import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ GET Student Attendance History
 */
router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ error: "Access denied" });
  }

  const studentId = req.user.id;

  const sql = `
    SELECT 
      a.date,
      a.status,
      c.title AS subject
    FROM attendance a
    LEFT JOIN users s ON s.id = a.student_id
    LEFT JOIN courses c ON c.id = s.course_id
    WHERE a.student_id = ?
    ORDER BY a.date DESC
  `;

  db.query(sql, [studentId], (err, result) => {
    if (err) {
      console.log("Attendance Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({
      success: true,
      attendance: result,
    });
  });
});

export default router;