import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Student Schedule
router.get("/schedule", verifyToken, (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT 
      c.title AS course,
      u.name AS teacher
    FROM users s
    LEFT JOIN courses c ON s.course_id = c.id
    LEFT JOIN users u ON s.teacher_id = u.id
    WHERE s.id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(result[0] || {});
  });
});

export default router;