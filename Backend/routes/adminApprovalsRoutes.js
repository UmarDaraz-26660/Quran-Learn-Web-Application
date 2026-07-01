import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/* 🔐 ADMIN CHECK */
const verifyAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin only" });
  }
  next();
};

/* =========================================
   ✅ GET ALL APPROVAL DATA
========================================= */
router.get("/approvals", verifyToken, verifyAdmin, (req, res) => {
  const data = {};

  // 🔹 Teachers
  db.query(
    "SELECT id, name, email, status FROM users WHERE role='teacher'",
    (err, teachers) => {
      if (err) return res.status(500).json({ error: "DB error" });

      data.teachers = teachers;

      // 🔹 Students (payment status)
      db.query(
        "SELECT id, name, email, is_paid FROM users WHERE role='student'",
        (err2, students) => {
          if (err2) return res.status(500).json({ error: "DB error" });

          data.students = students;

          res.json(data);
        }
      );
    }
  );
});

/* =========================================
   ✅ APPROVE TEACHER
========================================= */
router.post("/approve-teacher/:id", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    "UPDATE users SET status='approved' WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json({ success: true });
    }
  );
});

/* =========================================
   ❌ REJECT TEACHER
========================================= */
router.post("/reject-teacher/:id", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    "UPDATE users SET status='rejected' WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json({ success: true });
    }
  );
});

/* =========================================
   💰 APPROVE STUDENT PAYMENT
========================================= */
router.post("/approve-payment/:id", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    "UPDATE users SET is_paid=1 WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json({ success: true });
    }
  );
});

export default router;