// import express from "express";
// import db from "../config/db.js";
// import verifyToken from "../middleware/authMiddleware.js";

// const router = express.Router();

// // ✅ TEACHER DASHBOARD
// router.get("/", verifyToken, (req, res) => {
//   if (req.user.role !== "teacher") {
//     return res.status(403).json({ success: false });
//   }

//   const teacherId = req.user.id;

//   // ✅ Students + Parent
//   const studentsSql = `
//     SELECT 
//       s.id,
//       s.name,
//       s.email,
//       COALESCE(s.progress, 0) AS progress,
//       c.title AS course,
//       p.name AS parentName
//     FROM users s
//     LEFT JOIN users p ON p.id = s.parent_id
//     LEFT JOIN courses c ON c.id = s.course_id
//     WHERE s.role='student' AND s.teacher_id=?
//   `;

//   // ✅ Availability (IMPORTANT: slot column)
//   const availabilitySql = `
//     SELECT day, slot
//     FROM teacher_availability
//     WHERE teacher_id=?
//   `;

//   // ✅ PTMs
//   const ptmSql = `
//     SELECT id, status
//     FROM ptm_requests
//     WHERE teacher_id=?
//   `;

//   db.query(studentsSql, [teacherId], (err, students) => {
//     if (err) {
//       console.log(err);
//       return res.status(500).json({ error: "Students error" });
//     }

//     db.query(availabilitySql, [teacherId], (err, availabilityRaw) => {
//       if (err) {
//         console.log(err);
//         return res.status(500).json({ error: "Availability error" });
//       }

//       // ✅ group by day
//       const map = {};

//       availabilityRaw.forEach((row) => {
//         if (!map[row.day]) map[row.day] = [];
//         map[row.day].push(row.slot);
//       });

//       const availability = Object.keys(map).map((day) => ({
//         day,
//         slots: map[day],
//       }));

//       db.query(ptmSql, [teacherId], (err, ptms) => {
//         if (err) {
//           console.log(err);
//           return res.status(500).json({ error: "PTM error" });
//         }

//         res.json({
//           success: true,
//           students,
//           availability,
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

/**
 * ✅ TEACHER DASHBOARD
 */
router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({ success: false });
  }

  const teacherId = req.user.id;

  const studentsSql = `
    SELECT 
      s.id,
      s.name,
      COALESCE(s.progress, 0) AS progress,
      c.title AS course,
      p.name AS parentName
    FROM users s
    LEFT JOIN users p ON p.id = s.parent_id
    LEFT JOIN courses c ON c.id = s.course_id
    WHERE s.role='student' AND s.teacher_id=?
  `;

  const availabilitySql = `
    SELECT day, slot 
    FROM teacher_availability 
    WHERE teacher_id=?
  `;

  const ptmSql = `
    SELECT id, status 
    FROM ptm_requests 
    WHERE teacher_id=?
  `;

  db.query(studentsSql, [teacherId], (err, students) => {
    if (err) return res.status(500).json({ error: "Students error" });

    db.query(availabilitySql, [teacherId], (err, raw) => {
      if (err) return res.status(500).json({ error: "Availability error" });

      const grouped = {};
      raw.forEach((r) => {
        if (!grouped[r.day]) grouped[r.day] = [];
        grouped[r.day].push(r.slot);
      });

      const availability = Object.keys(grouped).map((day) => ({
        day,
        slots: grouped[day],
      }));

      db.query(ptmSql, [teacherId], (err, ptms) => {
        if (err) return res.status(500).json({ error: "PTM error" });

        res.json({
          success: true,
          students,
          availability,
          ptms,
        });
      });
    });
  });
});

export default router;