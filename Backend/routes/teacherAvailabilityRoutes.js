// import express from "express";
// import db from "../config/db.js";
// import verifyToken from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * ✅ GET Teacher Availability
//  */
// router.get("/", verifyToken, (req, res) => {
//   const teacherId = req.user.id;

//   const sql = `
//     SELECT day, slot 
//     FROM teacher_availability 
//     WHERE teacher_id=?
//     ORDER BY day
//   `;

//   db.query(sql, [teacherId], (err, results) => {
//     if (err) return res.status(500).json({ error: "DB error" });

//     // 👉 group by day
//     const grouped = {};

//     results.forEach((row) => {
//       if (!grouped[row.day]) {
//         grouped[row.day] = [];
//       }
//       grouped[row.day].push(row.slot);
//     });

//     const formatted = Object.keys(grouped).map((day) => ({
//       day,
//       slots: grouped[day],
//     }));

//     res.json(formatted);
//   });
// });

// /**
//  * ✅ ADD SLOT
//  */
// router.post("/add", verifyToken, (req, res) => {
//   const teacherId = req.user.id;
//   const { day, slot } = req.body;

//   if (!day || !slot) {
//     return res.status(400).json({ error: "Missing data" });
//   }

//   const sql =
//     "INSERT INTO teacher_availability (teacher_id, day, slot) VALUES (?, ?, ?)";

//   db.query(sql, [teacherId, day, slot], (err) => {
//     if (err) return res.status(500).json({ error: "DB error" });

//     res.json({ success: true });
//   });
// });

// /**
//  * ✅ DELETE SLOT
//  */
// router.delete("/delete", verifyToken, (req, res) => {
//   const teacherId = req.user.id;
//   const { day, slot } = req.body;

//   const sql =
//     "DELETE FROM teacher_availability WHERE teacher_id=? AND day=? AND slot=?";

//   db.query(sql, [teacherId, day, slot], (err) => {
//     if (err) return res.status(500).json({ error: "DB error" });

//     res.json({ success: true });
//   });
// });

// export default router;




import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * ✅ GET Teacher Availability
 */
router.get("/", verifyToken, (req, res) => {
  const teacherId = req.user.id;

  const sql = `
    SELECT day, slot 
    FROM teacher_availability 
    WHERE teacher_id=?
    ORDER BY day
  `;

  db.query(sql, [teacherId], (err, results) => {
    if (err) return res.status(500).json({ error: "DB error" });

    // 👉 group by day
    const grouped = {};

    results.forEach((row) => {
      if (!grouped[row.day]) {
        grouped[row.day] = [];
      }
      grouped[row.day].push(row.slot);
    });

    const formatted = Object.keys(grouped).map((day) => ({
      day,
      slots: grouped[day],
    }));

    res.json(formatted);
  });
});

/**
 * ✅ ADD SLOT
 */
router.post("/add", verifyToken, (req, res) => {
  const teacherId = req.user.id;
  const { day, slot } = req.body;

  if (!day || !slot) {
    return res.status(400).json({ error: "Missing data" });
  }

  const sql =
    "INSERT INTO teacher_availability (teacher_id, day, slot) VALUES (?, ?, ?)";

  db.query(sql, [teacherId, day, slot], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ success: true });
  });
});

/**
 * ✅ DELETE SLOT
 */
router.delete("/delete", verifyToken, (req, res) => {
  const teacherId = req.user.id;
  const { day, slot } = req.body;

  const sql =
    "DELETE FROM teacher_availability WHERE teacher_id=? AND day=? AND slot=?";

  db.query(sql, [teacherId, day, slot], (err) => {
    if (err) return res.status(500).json({ error: "DB error" });

    res.json({ success: true });
  });
});

export default router;