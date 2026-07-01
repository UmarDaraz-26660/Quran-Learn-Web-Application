import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";
const router = express.Router();

// ✅ Select Teacher
router.post("/select-teacher", verifyToken, (req, res) => {
  const { teacherId } = req.body;
  const userId = req.user.id;

  db.query(
    "UPDATE users SET teacher_id=? WHERE id=?",
    [teacherId, userId],
    (err) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json({ success: true });
    }
  );
});



router.post("/select-course", (req, res) => {
  const { userId, courseId } = req.body;

  if (!userId || !courseId) {
    return res.status(400).json({ error: "Missing data" });
  }

  const sql = "UPDATE users SET course_id=? WHERE id=?";

  db.query(sql, [courseId, userId], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ success: true });
  });
});

// ✅ Link Child (Parent)
router.post("/link-child", verifyToken, (req, res) => {
  const parentId = req.user.id;
  const { email } = req.body;

  db.query(
    "UPDATE users SET parent_id=? WHERE email=? AND role='student'",
    [parentId, email],
    (err, result) => {
      if (err) return res.json({ success: false });

      if (result.affectedRows === 0) {
        return res.json({ success: false, error: "Student not found" });
      }

      res.json({ success: true });
    }
  );
});

export default router;