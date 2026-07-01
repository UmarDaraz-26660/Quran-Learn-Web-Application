import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * 👨‍👩‍👧 Parent → Child Results Only
 */
router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "parent") {
    return res.status(403).json({ error: "Access denied" });
  }

  const parentId = req.user.id;

  const sql = `
    SELECT 
      s.name AS studentName,
      r.type,
      r.marks,
      r.total
    FROM results r
    JOIN users s ON s.id = r.student_id
    WHERE s.parent_id = ?
  `;

  db.query(sql, [parentId], (err, results) => {
    if (err) {
      console.log("Parent Results Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    // ✅ CALCULATE TOTAL
    let totalObtained = 0;
    let totalMax = 0;

    results.forEach((r) => {
      totalObtained += r.marks || 0;
      totalMax += r.total || 0;
    });

    const percentage =
      totalMax > 0
        ? ((totalObtained / totalMax) * 100).toFixed(2)
        : 0;

    let grade = "F";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";

    res.json({
      success: true,
      studentName: results[0]?.studentName || "",
      results,
      summary: {
        totalObtained,
        totalMax,
        percentage,
        grade,
      },
    });
  });
});

export default router;