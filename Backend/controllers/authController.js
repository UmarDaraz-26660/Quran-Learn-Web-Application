import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//  export const register = (req, res) => {
//   const { name, email, password, role, course_id } = req.body;

//   if (!name || !email || !password || !role) {
//     return res.status(400).json({ error: "All fields required" });
//   }

//   const hashedPassword = bcrypt.hashSync(password, 10);

//   const sql = `
//     INSERT INTO users (name, email, password, role, course_id)
//     VALUES (?, ?, ?, ?, ?)
//   `;

//   db.query(sql, [name, email, hashedPassword, role, course_id || null], (err, result) => {
//     if (err) return res.status(500).json({ error: "Email already exists" });

//     const token = jwt.sign(
//       { id: result.insertId, role },
//       "secret123",
//       { expiresIn: "7d" }
//     );

//     res.json({
//       success: true,
//       token,
//       user: { id: result.insertId, name, email, role, course_id },
//     });
//   });
// };



// export const login = (req, res) => {
//   const { email, password } = req.body;

//   const sql = "SELECT * FROM users WHERE email = ?";

//   db.query(sql, [email], (err, result) => {
//     if (err || result.length === 0) {
//       return res.status(400).json({ error: "User not found" });
//     }

//     const user = result[0];

//     const isMatch = bcrypt.compareSync(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({ error: "Invalid credentials" });
//     }

//     const token = jwt.sign(
//       { id: user.id, role: user.role },
//       "secret123",
//       { expiresIn: "7d" }
//     );

//     res.json({
//       success: true,
//       token,
//       user,
//     });
//   });
// };


export const register = (req, res) => {
  const { name, email, password, role, course_id } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "All fields required" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const sql = `
    INSERT INTO users (name, email, password, role, course_id, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, email, hashedPassword, role, course_id || null, "pending"], // ✅ added
    (err, result) => {
      if (err) return res.status(500).json({ error: "Email already exists" });

      const token = jwt.sign(
        { id: result.insertId, role },
        "secret123",
        { expiresIn: "7d" }
      );

      res.json({
        success: true,
        token,
        user: { id: result.insertId, name, email, role, course_id, status: "pending" },
      });
    }
  );
};


export const login = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], (err, result) => {
    if (err || result.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = result[0];

    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // ✅ 🔥 BLOCK TEACHER
    if (user.role === "teacher" && user.status !== "approved") {
      return res.status(403).json({
        error: "Your account is not approved by admin yet",
      });
    }

// ✅ 🔥 BLOCK STUDENT IF FEE NOT PAID
if (user.role === "student" && user.is_paid !== 1) {
  return res.status(403).json({
    error: "Please pay your fee before accessing the dashboard",
  });
}


    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secret123",
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token,
      user,
    });
  });
};