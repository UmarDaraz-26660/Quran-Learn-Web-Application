

import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ error: "Access denied" });
  }

  const studentId = req.user.id;

  // ✅ Teacher + Progress
  const teacherSql = `
    SELECT 
      t.name AS teacherName,
      COALESCE(s.progress, 0) AS progress
    FROM users s
    LEFT JOIN users t ON t.id = s.teacher_id
    WHERE s.id = ?
  `;

  // ✅ Schedule
  const scheduleSql = `
    SELECT day, slot AS time
    FROM teacher_availability
    WHERE teacher_id = (
      SELECT teacher_id FROM users WHERE id = ?
    )
  `;

  // ✅ Attendance history
  const attendanceSql = `
    SELECT 
      DATE_FORMAT(date, '%Y-%m-%d') AS date,
      status
    FROM attendance
    WHERE student_id = ?
    ORDER BY date DESC
  `;

  // ✅ Results
  const resultsSql = `
    SELECT type, marks, total
    FROM results
    WHERE student_id = ?
  `;

  db.query(teacherSql, [studentId], (err, teacherRes) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Teacher error" });
    }

    db.query(scheduleSql, [studentId], (err, scheduleRes) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: "Schedule error" });
      }

      db.query(attendanceSql, [studentId], (err, attendanceRes) => {
        if (err) {
          console.log(err);
          return res.status(500).json({ error: "Attendance error" });
        }

        db.query(resultsSql, [studentId], (err, resultsRes) => {
          if (err) {
            console.log(err);
            return res.status(500).json({ error: "Results error" });
          }

          // ✅ TOTAL RESULT CALCULATION
          let totalObtained = 0;
          let totalMax = 0;

          resultsRes.forEach((r) => {
            totalObtained += r.marks;
            totalMax += r.total;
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
            teacher: teacherRes[0]?.teacherName || "N/A",
            progress: teacherRes[0]?.progress || 0, // 🔥 KEY FIX
            schedule: scheduleRes,
            attendance: attendanceRes,
            summary: {
              totalObtained,
              totalMax,
              percentage,
              grade,
            },
          });
        });
      });
    });
  });
});

export default router;