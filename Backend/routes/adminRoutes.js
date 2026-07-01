import express from "express";
import db from "../config/db.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = `SELECT * FROM users WHERE email = ? AND role = 'admin'`;

  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });

    if (result.length === 0) {
      return res.status(401).json({ error: "Admin not found" });
    }

    const admin = result[0];

    // ✅ FIXED
    if (password !== admin.password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin.id, role: admin.role },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token,
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  });
});

export default router;