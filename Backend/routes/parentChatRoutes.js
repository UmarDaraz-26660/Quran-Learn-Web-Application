import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ Get Teacher of Parent's Child
 */
router.get("/teacher", verifyToken, (req, res) => {
  if (req.user.role !== "parent") {
    return res.status(403).json({ error: "Access denied" });
  }

  const parentId = req.user.id;

  const sql = `
    SELECT DISTINCT t.id, t.name
    FROM users s
    JOIN users t ON t.id = s.teacher_id
    WHERE s.parent_id = ?
  `;

  db.query(sql, [parentId], (err, result) => {
    if (err) {
      console.log("Teacher Fetch Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({
      success: true,
      teacher: result[0] || null,
    });
  });
});

/**
 * ✅ Get messages (Parent ↔ Teacher)
 */
router.get("/messages", verifyToken, (req, res) => {
  if (req.user.role !== "parent") {
    return res.status(403).json({ error: "Access denied" });
  }

  const parentId = req.user.id;

  const teacherSql = `
    SELECT teacher_id FROM users WHERE parent_id=? LIMIT 1
  `;

  db.query(teacherSql, [parentId], (err, teacherRes) => {
    if (err) return res.status(500).json({ error: "DB error" });

    const teacherId = teacherRes[0]?.teacher_id;

    if (!teacherId) {
      return res.json({ success: true, messages: [] });
    }

    const msgSql = `
      SELECT * FROM messages
      WHERE 
        (sender_id=? AND receiver_id=?)
        OR
        (sender_id=? AND receiver_id=?)
      ORDER BY created_at ASC
    `;

    db.query(
      msgSql,
      [parentId, teacherId, teacherId, parentId],
      (err, messages) => {
        if (err) return res.status(500).json({ error: "DB error" });

        res.json({
          success: true,
          teacherId,
          messages,
        });
      }
    );
  });
});

/**
 * ✅ Send message (Parent → Teacher)
 */
router.post("/send", verifyToken, (req, res) => {
  if (req.user.role !== "parent") {
    return res.status(403).json({ error: "Access denied" });
  }

  const parentId = req.user.id;
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message required" });
  }

  const teacherSql = `
    SELECT teacher_id FROM users WHERE parent_id=? LIMIT 1
  `;

  db.query(teacherSql, [parentId], (err, teacherRes) => {
    if (err) return res.status(500).json({ error: "DB error" });

    const teacherId = teacherRes[0]?.teacher_id;

    const insertSql = `
      INSERT INTO messages (sender_id, receiver_id, message)
      VALUES (?, ?, ?)
    `;

    db.query(insertSql, [parentId, teacherId, message], (err) => {
      if (err) return res.status(500).json({ error: "DB error" });

      res.json({ success: true });
    });
  });
});

export default router;