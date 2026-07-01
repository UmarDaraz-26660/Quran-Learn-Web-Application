import db from "../config/db.js";

const checkPayment = (req, res, next) => {
  const studentId = req.user.id;

  db.query(
    "SELECT is_paid FROM users WHERE id=?",
    [studentId],
    (err, result) => {
      if (err) return res.status(500).json({ error: "DB error" });

      if (result[0].is_paid === 0) {
        return res.status(403).json({
          error: "Payment not approved yet",
        });
      }

      next(); // ✅ allow access
    }
  );
};

export default checkPayment;