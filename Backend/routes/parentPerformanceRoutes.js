import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * 👨‍👩‍👧 Parent → Child Performance
 * Uses SAME progress logic as student dashboard (users.progress)
 */
router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "parent") {
    return res.status(403).json({ error: "Access denied" });
  }

  const parentId = req.user.id;

  const sql = `
    SELECT 
      s.id,
      s.name,
      s.email,
      COALESCE(s.progress, 0) AS progress,
      t.name AS teacher
    FROM users s
    LEFT JOIN users t ON t.id = s.teacher_id
    WHERE s.parent_id = ?
  `;

  db.query(sql, [parentId], (err, results) => {
    if (err) {
      console.log("Parent Performance Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({
      success: true,
      students: results,
    });
  });
});

export default router;