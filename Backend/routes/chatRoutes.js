import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ Get parents of teacher
 */
router.get("/parents", verifyToken, (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({ error: "Access denied" });
  }

  const teacherId = req.user.id;

  const sql = `
    SELECT DISTINCT p.id, p.name
    FROM users s
    JOIN users p ON p.id = s.parent_id
    WHERE s.teacher_id = ?
  `;

  db.query(sql, [teacherId], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ success: true, parents: result });
  });
});

/**
 * ✅ Get messages between teacher & parent
 */
router.get("/:parentId", verifyToken, (req, res) => {
  const teacherId = req.user.id;
  const parentId = req.params.parentId;

  const sql = `
    SELECT * FROM messages
    WHERE 
      (sender_id=? AND receiver_id=?)
      OR
      (sender_id=? AND receiver_id=?)
    ORDER BY created_at ASC
  `;

  db.query(sql, [teacherId, parentId, parentId, teacherId], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ success: true, messages: result });
  });
});

/**
 * ✅ Send message
 */
router.post("/send", verifyToken, (req, res) => {
  const senderId = req.user.id;
  const { receiverId, message } = req.body;

  if (!receiverId || !message) {
    return res.status(400).json({ error: "Missing data" });
  }

  const sql = `
    INSERT INTO messages (sender_id, receiver_id, message)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [senderId, receiverId, message], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ success: true });
  });
});

export default router;