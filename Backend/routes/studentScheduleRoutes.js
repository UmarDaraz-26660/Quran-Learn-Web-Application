import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ GET Student Schedule (Teacher Availability)
 */
router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ error: "Access denied" });
  }

  const studentId = req.user.id;

  const sql = `
    SELECT 
      ta.day,
      ta.slot AS time,
      t.name AS teacher,
      c.title AS course
    FROM users s
    LEFT JOIN users t ON t.id = s.teacher_id
    LEFT JOIN courses c ON c.id = s.course_id
    LEFT JOIN teacher_availability ta ON ta.teacher_id = t.id
    WHERE s.id = ?
    ORDER BY 
      FIELD(ta.day, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'),
      ta.slot
  `;

  db.query(sql, [studentId], (err, result) => {
    if (err) {
      console.log("Schedule Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({
      success: true,
      schedule: result,
    });
  });
});

export default router;