import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { ProtectedRoute } from "@/routes/ProtectedRoute";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminApprovals from "./pages/admin/AdminApprovals";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherStudents from "./pages/teacher/TeacherStudents";
import TeacherAvailability from "./pages/teacher/TeacherAvailability";
import TeacherAttendance from "./pages/teacher/TeacherAttendance";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentSchedule from "./pages/student/StudentSchedule";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentHomework from "./pages/student/StudentHomework";
import ParentDashboard from "./pages/parent/ParentDashboard";
import ParentPerformance from "./pages/parent/ParentPerformance";
import ParentAttendance from "./pages/parent/ParentAttendance";
import ParentMessages from "./pages/parent/ParentMessages";
import PTMPage from "./pages/PTMPage";
import NotFound from "./pages/NotFound";



import SelectCoursePage from "./pages/student/SelectCoursePage";
import SelectTeacherPage from "./pages/student/SelectTeacherPage";
import LinkChildPage from "./pages/parent/LinkChildPage";
import ResultsPage from "./pages/teacher/ResultsPage";
import StudentResults from "./pages/student/StudentResults";

import ParentResults from "./pages/parent/ParentResults";
 import TeacherChat from "./pages/teacher/TeacherChat";
import PaymentPage from "./pages/student/PaymentPage";

import AdminLogin from "@/pages/AdminLogin";



const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Admin */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin/approvals" element={<ProtectedRoute allowedRoles={['admin']}><AdminApprovals /></ProtectedRoute>} />

            {/* Teacher */}
            <Route path="/teacher" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherDashboard /></ProtectedRoute>} />
            <Route path="/teacher/students" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherStudents /></ProtectedRoute>} />
            <Route path="/teacher/availability" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherAvailability /></ProtectedRoute>} />
            <Route path="/teacher/attendance" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherAttendance /></ProtectedRoute>} />
            <Route path="/teacher/ptm" element={<ProtectedRoute allowedRoles={['teacher']}><PTMPage /></ProtectedRoute>} />
            <Route path="/teacher/results" element={<ResultsPage />} />

<Route path="/teacher/chat" element={<TeacherChat />} />

            {/* Student */}
            <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
            <Route path="/student/schedule" element={<ProtectedRoute allowedRoles={['student']}><StudentSchedule /></ProtectedRoute>} />
            <Route path="/student/attendance" element={<ProtectedRoute allowedRoles={['student']}><StudentAttendance /></ProtectedRoute>} />
            <Route path="/student/homework" element={<ProtectedRoute allowedRoles={['student']}><StudentHomework /></ProtectedRoute>} />
            <Route path="/student/results" element={<StudentResults />} />
    
<Route path="/payment" element={<PaymentPage />} />
      
            {/* Parent */}
            <Route path="/parent" element={<ProtectedRoute allowedRoles={['parent']}><ParentDashboard /></ProtectedRoute>} />
            <Route path="/parent/performance" element={<ProtectedRoute allowedRoles={['parent']}><ParentPerformance /></ProtectedRoute>} />
            <Route path="/parent/attendance" element={<ProtectedRoute allowedRoles={['parent']}><ParentAttendance /></ProtectedRoute>} />
            <Route path="/parent/ptm" element={<ProtectedRoute allowedRoles={['parent']}><PTMPage /></ProtectedRoute>} />
            <Route path="/parent/messages" element={<ProtectedRoute allowedRoles={['parent']}><ParentMessages /></ProtectedRoute>} />
            <Route path="/parent/results" element={<ParentResults />} />

            {/* admin */}
            <Route path="/admin-login" element={<AdminLogin />} />



            
   




{/* Student Onboarding */}
<Route 
  path="/select-course" 
  element={
    <ProtectedRoute allowedRoles={['student']}>
      <SelectCoursePage />
    </ProtectedRoute>
  } 
/>

<Route 
  path="/select-teacher/:courseId" 
  element={
    <ProtectedRoute allowedRoles={['student']}>
      <SelectTeacherPage />
    </ProtectedRoute>
  } 
/>

{/* Parent Onboarding */}
<Route 
  path="/link-child" 
  element={
    <ProtectedRoute allowedRoles={['parent']}>
      <LinkChildPage />
    </ProtectedRoute>
  } 
/>


            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
