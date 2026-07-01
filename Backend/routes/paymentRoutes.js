import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * 📤 Submit Payment Proof
 */
router.post("/submit", verifyToken, (req, res) => {
  const studentId = req.user.id;
  const { method, transactionId } = req.body;

  if (!method || !transactionId) {
    return res.status(400).json({ error: "Missing data" });
  }

  const sql = `
    INSERT INTO payments (student_id, amount, method, transaction_id, status)
    VALUES (?, ?, ?, ?, 'pending')
  `;

  db.query(sql, [studentId, 10000, method, transactionId], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "DB error" });
    }

    res.json({ success: true });
  });
});

export default router;