// import express from "express";
// import db from "../config/db.js";
// import verifyToken from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * GET /api/teachers/students
//  * Logged-in teacher → fetch assigned students
//  */
// router.get("/students", verifyToken, (req, res) => {
//   if (req.user.role !== "teacher") {
//     return res.status(403).json({
//       success: false,
//       message: "Access denied",
//     });
//   }

//   const teacherId = req.user.id;


// const sql = `
//  SELECT 
//   s.id,
//   s.name,
//   c.title AS course,
//   s.progress,
//   a.status
// FROM users s
// LEFT JOIN courses c ON s.course_id = c.id
// LEFT JOIN attendance a 
//   ON a.student_id = s.id 
//   AND a.date = CURDATE()
// WHERE s.role='student' 
//   AND s.teacher_id=?
// `;




//   db.query(sql, [teacherId], (err, result) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({
//         success: false,
//         message: "DB error",
//       });
//     }

//     res.json({
//       success: true,
//       students: result,
//     });
//   });
// });


// export default router;



// import express from "express";
// import db from "../config/db.js";
// import verifyToken from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * GET /api/teachers/students
//  */
// router.get("/students", verifyToken, async (req, res) => {
//   try {
//     if (req.user.role !== "teacher") {
//       return res.status(403).json({
//         success: false,
//         message: "Access denied",
//       });
//     }

//     const teacherId = req.user.id;

//     const sql = `
//       SELECT 
//         s.id,
//         s.name,
//         c.title AS course,
//         COALESCE(s.progress, 0) AS progress,
//         a.status
//       FROM users s
//       LEFT JOIN courses c ON s.course_id = c.id
//       LEFT JOIN attendance a 
//         ON a.student_id = s.id 
//         AND a.date = CURDATE()
//       WHERE s.role='student' 
//         AND s.teacher_id=?
//     `;

//     const [students] = db.query(sql, [teacherId]);

//     res.json({
//       success: true,
//       students,
//     });

//   } catch (err) {
//     console.error("Students route error:", err);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// });

// export default router;





import express from "express";
import db from "../config/db.js";
import verifyToken from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/students", verifyToken, (req, res) => {
  if (req.user.role !== "teacher") {
    return res.status(403).json({
      success: false,
      message: "Access denied",
    });
  }

  const teacherId = req.user.id;

  const sql = `
    SELECT 
      s.id,
      s.name,
      s.email,                    -- ✅ ADD THIS
      COALESCE(s.progress, 0) AS progress,
      c.title AS course,
      p.name AS parentName       -- ✅ ADD THIS
    FROM users s
    LEFT JOIN users p ON p.id = s.parent_id   -- ✅ JOIN PARENT
    LEFT JOIN courses c ON c.id = s.course_id
    WHERE s.role = 'student'
      AND s.teacher_id = ?
    ORDER BY s.id DESC
  `;

  db.query(sql, [teacherId], (err, result) => {
    if (err) {
      console.error("Students Error:", err);
      return res.status(500).json({
        success: false,
        message: "DB error",
      });
    }

    res.json({
      success: true,
      students: result,
    });
  });
});

export default router;