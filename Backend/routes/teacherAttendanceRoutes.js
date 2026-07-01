// import express from "express";
// import db from "../config/db.js";
// import verifyToken from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * ✅ GET students + attendance (today)
//  */
// router.get("/", verifyToken, (req, res) => {
//   if (req.user.role !== "teacher") {
//     return res.status(403).json({ error: "Access denied" });
//   }

//   const teacherId = req.user.id;

//   const sql = `
//     SELECT 
//       s.id,
//       s.name,
//       c.title AS course,
//       a.status
//     FROM users s
//     LEFT JOIN courses c ON s.course_id = c.id
//     LEFT JOIN attendance a 
//       ON a.student_id = s.id 
//       AND a.date = CURDATE()
//     WHERE s.role='student' 
//       AND s.teacher_id=?
//   `;

//   db.query(sql, [teacherId], (err, result) => {
//     if (err) return res.status(500).json({ error: "DB error" });

//     res.json({
//       success: true,
//       students: result,
//     });
//   });
// });

// /**
//  * ✅ MARK attendance
//  */
// // router.post("/mark", verifyToken, (req, res) => {
// //   if (req.user.role !== "teacher") {
// //     return res.status(403).json({ error: "Access denied" });
// //   }

// //   const teacherId = req.user.id;
// //   const { studentId, status } = req.body;

// //   if (!studentId || !status) {
// //     return res.status(400).json({ error: "Missing data" });
// //   }

// //   // 👉 prevent duplicate for same day
// //   const checkSql = `
// //     SELECT * FROM attendance 
// //     WHERE student_id=? AND date=CURDATE()
// //   `;

// //   db.query(checkSql, [studentId], (err, result) => {
// //     if (err) return res.status(500).json({ error: "DB error" });

// //     if (result.length > 0) {
// //       // update
// //       const updateSql = `
// //         UPDATE attendance 
// //         SET status=? 
// //         WHERE student_id=? AND date=CURDATE()
// //       `;

// //       db.query(updateSql, [status, studentId], (err) => {
// //         if (err) return res.status(500).json({ error: "DB error" });

// //         return res.json({ success: true });
// //       });
// //     } else {
// //       // insert
// //       const insertSql = `
// //         INSERT INTO attendance (student_id, teacher_id, date, status)
// //         VALUES (?, ?, CURDATE(), ?)
// //       `;

// //       db.query(insertSql, [studentId, teacherId, status], (err) => {
// //         if (err) return res.status(500).json({ error: "DB error" });

// //         return res.json({ success: true });
// //       });
// //     }
// //   });
// // });




// router.post("/mark", verifyToken, (req, res) => {
//   if (req.user.role !== "teacher") {
//     return res.status(403).json({ error: "Access denied" });
//   }

//   const teacherId = req.user.id;
//   const { studentId, status } = req.body;

//   if (!studentId || !status) {
//     return res.status(400).json({ error: "Missing data" });
//   }

//   // 1️⃣ Check today's attendance
//   const checkSql = `
//     SELECT * FROM attendance 
//     WHERE student_id=? AND date=CURDATE()
//   `;

//   db.query(checkSql, [studentId], (err, result) => {
//     if (err) return res.status(500).json({ error: "DB error" });

//     const updateProgress = () => {
//       // ONLY increase if PRESENT
//       if (status === "present") {
//         const progressSql = `
//           UPDATE users 
//           SET progress = 
//             CASE 
//               WHEN progress >= 29 THEN 0
//               ELSE progress + 1
//             END
//           WHERE id = ?
//         `;

//         db.query(progressSql, [studentId]);
//       }
//     };

//     if (result.length > 0) {
//       // 🔄 UPDATE attendance
//       const updateSql = `
//         UPDATE attendance 
//         SET status=? 
//         WHERE student_id=? AND date=CURDATE()
//       `;

//       db.query(updateSql, [status, studentId], (err) => {
//         if (err) return res.status(500).json({ error: "DB error" });

//         updateProgress(); // 🔥 update progress

//         return res.json({ success: true });
//       });

//     } else {
//       // ➕ INSERT attendance
//       const insertSql = `
//         INSERT INTO attendance (student_id, teacher_id, date, status)
//         VALUES (?, ?, CURDATE(), ?)
//       `;

//       db.query(insertSql, [studentId, teacherId, status], (err) => {
//         if (err) return res.status(500).json({ error: "DB error" });

//         updateProgress(); // 🔥 update progress

//         return res.json({ success: true });
//       });
//     }
//   });
// });

// export default router;


import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ GET students + today's attendance
 */
router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({ error: "Access denied" });
  }

  const teacherId = req.user.id;

  const sql = `
    SELECT 
      s.id,
      s.name,
      c.title AS course,
      COALESCE(s.progress, 0) AS progress,
      a.status
    FROM users s
    LEFT JOIN courses c ON s.course_id = c.id
    LEFT JOIN attendance a 
      ON a.student_id = s.id 
      AND a.date = CURDATE()
    WHERE s.role='student' 
      AND s.teacher_id=?
  `;

  db.query(sql, [teacherId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({ success: true, students: result });
  });
});

/**
 * ✅ MARK attendance + update progress
 */
router.post("/mark", verifyToken, (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({ error: "Access denied" });
  }

  const teacherId = req.user.id;
  const { studentId, status } = req.body;

  if (!studentId || !status) {
    return res.status(400).json({ error: "Missing data" });
  }

  const checkSql = `
    SELECT * FROM attendance 
    WHERE student_id=? AND date=CURDATE()
  `;

  db.query(checkSql, [studentId], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });

    const updateProgress = () => {
      if (status === "present") {
        const progressSql = `
          UPDATE users 
          SET progress = 
            CASE 
              WHEN progress >= 29 THEN 0
              ELSE progress + 1
            END
          WHERE id = ?
        `;

        db.query(progressSql, [studentId], (err) => {
          if (err) console.log("Progress error:", err);
        });
      }
    };

    if (result.length > 0) {
      // update
      db.query(
        `UPDATE attendance SET status=? WHERE student_id=? AND date=CURDATE()`,
        [status, studentId],
        (err) => {
          if (err) return res.status(500).json({ error: "DB error" });

          updateProgress();
          res.json({ success: true });
        }
      );
    } else {
      // insert
      db.query(
        `INSERT INTO attendance (student_id, teacher_id, date, status)
         VALUES (?, ?, CURDATE(), ?)`,
        [studentId, teacherId, status],
        (err) => {
          if (err) return res.status(500).json({ error: "DB error" });

          updateProgress();
          res.json({ success: true });
        }
      );
    }
  });
});

export default router;