import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/* 🔐 ADMIN CHECK */
const verifyAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin only" });
  }
  next();
};

//
// =======================================
// ✅ GET STATS
// =======================================
//
router.get("/stats", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM users WHERE role='teacher') AS teachers,
      (SELECT COUNT(*) FROM users WHERE role='student') AS students,
      (SELECT COUNT(*) FROM users WHERE role='parent') AS parents,
      (SELECT COUNT(*) FROM users WHERE role='teacher' AND status='pending') AS pendingApprovals
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Stats Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json(result[0]);
  });
});

//
// =======================================
// ✅ GET TEACHERS (FOR APPROVAL TABLE)
// =======================================
//
router.get("/teachers", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT id, name, email, status
    FROM users
    WHERE role='teacher'
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Teachers Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json(result);
  });
});

//
// =======================================
// ✅ APPROVE TEACHER
// =======================================
//
router.post("/approve-teacher/:id", verifyToken, verifyAdmin, (req, res) => {
  const sql = `UPDATE users SET status='approved' WHERE id=?`;

  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error("Approve Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({ success: true });
  });
});

//
// =======================================
// ❌ REJECT TEACHER
// =======================================
//
router.post("/reject-teacher/:id", verifyToken, verifyAdmin, (req, res) => {
  const sql = `UPDATE users SET status='rejected' WHERE id=?`;

  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error("Reject Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({ success: true });
  });
});

//
// =======================================
// ✅ GET STUDENTS
// =======================================
//
router.get("/students", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT 
      s.id,
      s.name,
      s.email,
      t.name AS teacher,
      s.progress,
      c.title AS course
    FROM users s
    LEFT JOIN users t 
      ON t.id = s.teacher_id
    LEFT JOIN courses c
      ON c.id = s.course_id
    WHERE s.role='student'
    ORDER BY s.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Students Error:", err);
      return res.status(500).json({ error: err.message });
    }

    res.json(result);
  });
});

export default router;