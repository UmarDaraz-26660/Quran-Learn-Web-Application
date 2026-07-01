import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

//
// ✅ ADMIN CHECK
//
const verifyAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin only access" });
  }
  next();
};

//
// ===================== GET TEACHERS =====================
//
router.get("/teachers", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT 
      u.id,
      u.name,
      u.email,
      u.status,
      COUNT(s.id) AS students
    FROM users u
    LEFT JOIN users s 
      ON s.teacher_id = u.id 
      AND s.role = 'student'
    WHERE u.role = 'teacher'
    GROUP BY u.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "DB error" });
    }
    res.json(result);
  });
});

//
// ===================== GET STUDENTS =====================
//
router.get("/students", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT 
      s.id,
      s.name,
      s.email,
      t.name AS teacher,
      s.progress
    FROM users s
    LEFT JOIN users t 
      ON t.id = s.teacher_id
    WHERE s.role = 'student'
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "DB error" });
    }
    res.json(result);
  });
});

//
// ===================== GET PARENTS =====================
//
router.get("/parents", verifyToken, verifyAdmin, (req, res) => {
  const sql = `
    SELECT 
      p.id,
      p.name,
      p.email,
      GROUP_CONCAT(s.name) AS children
    FROM users p
    LEFT JOIN users s 
      ON s.parent_id = p.id
    WHERE p.role = 'parent'
    GROUP BY p.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "DB error" });
    }

    // ✅ Convert children string → array
    const formatted = result.map(p => ({
      ...p,
      children: p.children ? p.children.split(",") : []
    }));

    res.json(formatted);
  });
});

export default router;