import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ GET RESULTS (Teacher + Student)
 */
router.get("/", verifyToken, (req, res) => {
  const userId = req.user.id;
  const role = req.user.role;

  let sql = `
    SELECT 
      r.id,
      r.type,
      r.title,
      r.marks,
      r.total,
      r.created_at,
      s.name AS student,

      ROUND((r.marks / r.total) * 100, 1) AS percentage,

      CASE
        WHEN (r.marks / r.total) * 100 >= 90 THEN 'A+'
        WHEN (r.marks / r.total) * 100 >= 80 THEN 'A'
        WHEN (r.marks / r.total) * 100 >= 70 THEN 'B'
        WHEN (r.marks / r.total) * 100 >= 60 THEN 'C'
        ELSE 'F'
      END AS grade

    FROM results r
    JOIN users s ON s.id = r.student_id
  `;

  if (role === "teacher") {
    sql += " WHERE r.teacher_id=?";
  } else if (role === "student") {
    sql += " WHERE r.student_id=?";
  } else {
    return res.status(403).json({ success: false });
  }

  sql += " ORDER BY r.created_at DESC";

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.log("RESULT ERROR:", err);
      return res.status(500).json({ success: false });
    }

    res.json({ success: true, results: result });
  });
});

/**
 * ✅ ADD RESULT (Teacher)
 */
router.post("/add", verifyToken, (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({ error: "Only teachers allowed" });
  }

  const teacherId = req.user.id;
  const { studentId, type, title, marks, total } = req.body;

  if (!studentId || !type || !marks || !total) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const sql = `
    INSERT INTO results 
    (student_id, teacher_id, type, title, marks, total)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [studentId, teacherId, type, title || "", marks, total],
    (err) => {
      if (err) {
        console.log("ADD ERROR:", err);
        return res.status(500).json({ error: "DB error" });
      }

      res.json({ success: true });
    }
  );
});

/**
 * ✅ DELETE RESULT (optional)
 */
router.delete("/:id", verifyToken, (req, res) => {
  db.query("DELETE FROM results WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json({ success: true });
  });
});

export default router;