import express from "express";
import db from "../config/db.js";

const router = express.Router();

// ✅ Get teachers by course
router.get("/", (req, res) => {
  const { courseId } = req.query;

  const sql = `
    SELECT id, name, email 
    FROM users 
    WHERE role='teacher' AND course_id=?
  `;

  db.query(sql, [courseId], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(result);
  });
});



export default router;