import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * 👨‍👩‍👧 PARENT: Child Attendance + Progress (0–30)
 */
router.get("/", verifyToken, (req, res) => {
  if (req.user.role !== "parent") {
    return res.status(403).json({ error: "Access denied" });
  }

  const parentId = req.user.id;

  const sql = `
    SELECT 
      a.date,
      a.status,
      s.name AS studentName
    FROM attendance a
    JOIN users s ON s.id = a.student_id
    WHERE s.parent_id = ?
    ORDER BY a.date DESC
  `;

  db.query(sql, [parentId], (err, result) => {
    if (err) {
      console.log("Parent Attendance Error:", err);
      return res.status(500).json({ error: "DB error" });
    }

    // ✅ Count PRESENT classes
    const presentCount = result.filter(
      (r) => r.status === "present"
    ).length;

    // 🔁 Reset after 30
    const progress = presentCount % 30;

    res.json({
      success: true,
      attendance: result,
      summary: {
        presentClasses: progress, // 0–30
        totalCycle: 30,
      },
    });
  });
});

export default router;