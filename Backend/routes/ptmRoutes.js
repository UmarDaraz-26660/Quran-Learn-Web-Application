// import express from "express";
// import db from "../config/db.js";
// import verifyToken from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * ✅ GET PTMs (Teacher + Parent)
//  */
// router.get("/", verifyToken, (req, res) => {
//   const userId = req.user.id;
//   const role = req.user.role;

//   let sql = `
//     SELECT 
//       p.id,
//       parent.name AS parent,
//       teacher.name AS teacher,
//       student.name AS student,
//       p.date,
//       p.time,
//       p.status
//     FROM ptm_requests p
//     JOIN users student ON student.id = p.student_id
//     JOIN users parent ON parent.id = student.parent_id
//     JOIN users teacher ON teacher.id = p.teacher_id
//   `;

//   if (role === "teacher") {
//     sql += " WHERE p.teacher_id=?";
//   } else if (role === "parent") {
//     sql += " WHERE student.parent_id=?";
//   }

//   db.query(sql, [userId], (err, result) => {
//     if (err) {
//       console.log("GET ERROR:", err);
//       return res.status(500).json({ success: false });
//     }

//     res.json({ success: true, ptms: result });
//   });
// });

// /**
//  * ✅ CREATE PTM (ONLY TEACHER)
//  */
// router.post("/create", verifyToken, (req, res) => {
//   if (req.user.role !== "teacher") {
//     return res.status(403).json({ error: "Only teachers allowed" });
//   }

//   const teacherId = req.user.id;
//   const { studentId, date, time } = req.body;

//   const sql = `
//     INSERT INTO ptm_requests 
//     (teacher_id, student_id, date, time, status)
//     VALUES (?, ?, ?, ?, 'pending')
//   `;

//   db.query(sql, [teacherId, studentId, date, time], (err) => {
//     if (err) {
//       console.log("INSERT ERROR:", err);
//       return res.status(500).json({ error: "DB error" });
//     }

//     res.json({ success: true });
//   });
// });

// /**
//  * ✅ UPDATE STATUS (BOTH CAN UPDATE)
//  */
// router.post("/update-status", verifyToken, (req, res) => {
//   const { id, status } = req.body;

//   db.query(
//     "UPDATE ptm_requests SET status=? WHERE id=?",
//     [status, id],
//     (err) => {
//       if (err) {
//         console.log("UPDATE ERROR:", err);
//         return res.status(500).json({ error: "DB error" });
//       }

//       res.json({ success: true });
//     }
//   );
// });

// export default router;




import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ GET PTMs
 */
router.get("/", verifyToken, (req, res) => {
  const userId = req.user.id;
  const role = req.user.role;

  let sql = `
    SELECT 
      p.id,
      parent.name AS parent,
      teacher.name AS teacher,
      student.name AS student,
      p.date,
      p.time,
      p.status
    FROM ptm_requests p
    JOIN users student ON student.id = p.student_id
    JOIN users parent ON parent.id = student.parent_id
    JOIN users teacher ON teacher.id = p.teacher_id
  `;

  if (role === "teacher") {
    sql += " WHERE p.teacher_id=?";
  } else if (role === "parent") {
    sql += " WHERE student.parent_id=?";
  }

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ success: false });
    }

    res.json({ success: true, ptms: result });
  });
});

/**
 * ✅ CREATE PTM (teacher only)
 */
router.post("/create", verifyToken, (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({ error: "Only teachers allowed" });
  }

  const teacherId = req.user.id;
  const { studentId, date, time } = req.body;

  const sql = `
    INSERT INTO ptm_requests 
    (teacher_id, student_id, date, time, status)
    VALUES (?, ?, ?, ?, 'pending')
  `;

  db.query(sql, [teacherId, studentId, date, time], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ success: true });
  });
});

/**
 * ✅ UPDATE STATUS
 */
router.post("/update-status", verifyToken, (req, res) => {
  const { id, status } = req.body;

  db.query(
    "UPDATE ptm_requests SET status=? WHERE id=?",
    [status, id],
    (err) => {
      if (err) return res.status(500).json({ error: "DB error" });

      res.json({ success: true });
    }
  );
});

export default router;