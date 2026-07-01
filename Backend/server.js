


import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import teacherStudentsRoute from "./routes/teacherStudents.route.js";
import teacherAvailabilityRoutes from "./routes/teacherAvailabilityRoutes.js";
import teacherDashboardRoutes from "./routes/teacherDashboardRoutes.js";
import studentAttendanceRoutes from "./routes/studentAttendanceRoutes.js";




import teacherAttendanceRoutes from "./routes/teacherAttendanceRoutes.js";
import ptmRoutes from "./routes/ptmRoutes.js";
import studentScheduleRoutes from "./routes/studentScheduleRoutes.js";
import resultsRoutes from "./routes/resultsRoutes.js";
import studentDashboardRoutes from "./routes/studentDashboardRoutes.js";
import parentAttendanceRoutes from "./routes/parentAttendanceRoutes.js";
import parentPerformanceRoutes from "./routes/parentPerformanceRoutes.js";
import parentDashboardRoutes from "./routes/parentDashboardRoutes.js";
import parentResultsRoutes from "./routes/parentResultsRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import parentChatRoutes from "./routes/parentChatRoutes.js";

import paymentRoutes from "./routes/paymentRoutes.js";

import adminRoutes from "./routes/adminRoutes.js";

import adminDashboardRoutes from "./routes/adminDashboardRoutes.js";
import adminUsersRoute from "./routes/adminusersRoute.js";
import adminApprovalsRoutes from "./routes/adminApprovalsRoutes.js";















dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/users", userRoutes);

// 🔥 IMPORTANT: same base path (no conflict)
app.use("/api/teachers", teacherRoutes);
app.use("/api/teachers", teacherStudentsRoute);

app.use("/api/students", studentRoutes);
app.use("/api/teacher-availability", teacherAvailabilityRoutes);
app.use("/api/teacher-attendance", teacherAttendanceRoutes);


// app.use("/api/teacher-dashboard", teacherDashboardRoutes);
app.use("/api/teacher/dashboard", teacherDashboardRoutes);
app.use("/api/results", resultsRoutes);
app.use("/api/chat", chatRoutes);


// admin routes
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminDashboardRoutes);
app.use("/api/admin-users", adminUsersRoute);

app.use("/api/admin", adminApprovalsRoutes);




app.use("/api/ptm", ptmRoutes);


// student routes 

app.use("/api/student-attendance", studentAttendanceRoutes);
app.use("/api/student-schedule", studentScheduleRoutes);


app.use("/api/student/dashboard", studentDashboardRoutes);

// parent teacher 

app.use("/api/parent-attendance", parentAttendanceRoutes);

app.use("/api/parent-performance", parentPerformanceRoutes);
app.use("/api/parent/dashboard", parentDashboardRoutes);


app.use("/api/parent-results", parentResultsRoutes);

app.use("/api/parent-chat", parentChatRoutes);


// payment route
app.use("/api/payment", paymentRoutes);



app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});