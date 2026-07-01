// import express from "express";
// import db from "../config/db.js";
// import verifyToken from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * 👨‍👩‍👧 Parent Dashboard
//  */
// router.get("/", verifyToken, (req, res) => {
//   if (req.user.role !== "parent") {
//     return res.status(403).json({ error: "Access denied" });
//   }

//   const parentId = req.user.id;

//   // ✅ CHILD INFO + PROGRESS
//   const studentSql = `
//     SELECT 
//       s.id,
//       s.name,
//       s.email,
//       COALESCE(s.progress, 0) AS progress,
//       t.name AS teacher,
//       c.title AS surah
//     FROM users s
//     LEFT JOIN users t ON t.id = s.teacher_id
//     LEFT JOIN courses c ON c.id = s.course_id
//     WHERE s.parent_id = ?
//   `;

//   // ✅ ATTENDANCE
//   const attendanceSql = `
//     SELECT 
//       DATE_FORMAT(a.date, '%Y-%m-%d') AS date,
//       a.status,
//       c.title AS subject
//     FROM attendance a
//     LEFT JOIN users s ON s.id = a.student_id
//     LEFT JOIN courses c ON c.id = s.course_id
//     WHERE s.parent_id = ?
//     ORDER BY a.date DESC
//   `;

//   // ✅ PTMs
//   const ptmSql = `
//     SELECT id, status, date, time
//     FROM ptm_requests
//     WHERE student_id IN (
//       SELECT id FROM users WHERE parent_id = ?
//     )
//   `;

//   db.query(studentSql, [parentId], (err, students) => {
//     if (err) {
//       console.log(err);
//       return res.status(500).json({ error: "Student error" });
//     }

//     db.query(attendanceSql, [parentId], (err, attendance) => {
//       if (err) {
//         console.log(err);
//         return res.status(500).json({ error: "Attendance error" });
//       }

//       db.query(ptmSql, [parentId], (err, ptms) => {
//         if (err) {
//           console.log(err);
//           return res.status(500).json({ error: "PTM error" });
//         }

//         res.json({
//           success: true,
//           students,
//           attendance,
//           ptms,
//         });
//       });
//     });
//   });
// });

// export default router;




import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "parent") {
    return res.status(403).json({ error: "Access denied" });
  }

  const parentId = req.user.id;

  // ✅ CHILD INFO
  const studentSql = `
    SELECT 
      s.id,
      s.name,
      s.email,
      COALESCE(s.progress, 0) AS progress,
      t.name AS teacher,
      c.title AS surah
    FROM users s
    LEFT JOIN users t ON t.id = s.teacher_id
    LEFT JOIN courses c ON c.id = s.course_id
    WHERE s.parent_id = ?
  `;

  // ✅ RESULTS
  const resultsSql = `
    SELECT 
      r.type,
      r.marks,
      r.total
    FROM results r
    WHERE r.student_id IN (
      SELECT id FROM users WHERE parent_id = ?
    )
  `;

  // ✅ UPCOMING PTMs (ONLY APPROVED + FUTURE)
  const ptmSql = `
    SELECT 
      id,
      date,
      time,
      status
    FROM ptm_requests
    WHERE student_id IN (
      SELECT id FROM users WHERE parent_id = ?
    )
    AND status = 'approved'
    AND date >= CURDATE()
    ORDER BY date ASC
  `;

  db.query(studentSql, [parentId], (err, students) => {
    if (err) return res.status(500).json({ error: "Student error" });

    db.query(resultsSql, [parentId], (err, results) => {
      if (err) return res.status(500).json({ error: "Results error" });

      db.query(ptmSql, [parentId], (err, ptms) => {
        if (err) return res.status(500).json({ error: "PTM error" });

        // ✅ CALCULATE RESULT SUMMARY
        let totalObtained = 0;
        let totalMax = 0;

        results.forEach((r) => {
          totalObtained += r.marks || 0;
          totalMax += r.total || 0;
        });

        const percentage =
          totalMax > 0
            ? ((totalObtained / totalMax) * 100).toFixed(2)
            : 0;

        let grade = "F";
        if (percentage >= 90) grade = "A+";
        else if (percentage >= 80) grade = "A";
        else if (percentage >= 70) grade = "B";
        else if (percentage >= 60) grade = "C";
        else if (percentage >= 50) grade = "D";

        res.json({
          success: true,
          students,
          summary: {
            totalObtained,
            totalMax,
            percentage,
            grade,
          },
          ptms,
        });
      });
    });
  });
});

export default router;