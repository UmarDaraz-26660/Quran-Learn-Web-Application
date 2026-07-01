// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { StatsCard } from '@/components/StatsCard';
// import { DataTable } from '@/components/DataTable';
// import { Badge } from '@/components/ui/badge';
// import { api } from '@/services/api';
// import { useAuth } from '@/context/AuthContext';
// import { BookOpen, CalendarDays, ClipboardList, FileText } from 'lucide-react';

// const StudentDashboard = () => {
//   const { user } = useAuth();
//   const [schedule, setSchedule] = useState<any[]>([]);
//   const [attendance, setAttendance] = useState<any[]>([]);
//   const [homework, setHomework] = useState<any[]>([]);

//   useEffect(() => {
//     api.getSchedule().then(setSchedule);
//     api.getAttendance().then(setAttendance);
//     api.getHomework().then(setHomework);
//   }, []);

//   const presentCount = attendance.filter(a => a.status === 'present').length;

//   return (
//     <DashboardLayout>
//       <PageHeader title="Student Dashboard" description={`Welcome, ${user?.name}`} />
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         <StatsCard title="Assigned Teacher" value="Ahmed Ali" icon={BookOpen} variant="teal" />
//         <StatsCard title="Classes This Week" value={schedule.length} icon={CalendarDays} variant="gold" />
//         <StatsCard title="Attendance Rate" value={`${Math.round((presentCount / attendance.length) * 100)}%`} icon={ClipboardList} variant="success" />
//         <StatsCard title="Pending Homework" value={homework.filter(h => h.status === 'pending').length} icon={FileText} variant="default" />
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div>
//           <h2 className="text-xl font-display font-bold mb-3">Class Schedule</h2>
//           <div className="bg-card rounded-xl shadow-card divide-y">
//             {schedule.map((s, i) => (
//               <div key={i} className="p-4 flex items-center justify-between">
//                 <div>
//                   <p className="font-medium">{s.subject}</p>
//                   <p className="text-sm text-muted-foreground">{s.teacher}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-sm font-medium">{s.day}</p>
//                   <p className="text-xs text-muted-foreground">{s.time}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div>
//           <h2 className="text-xl font-display font-bold mb-3">Recent Homework</h2>
//           <div className="bg-card rounded-xl shadow-card divide-y">
//             {homework.map(h => (
//               <div key={h.id} className="p-4 flex items-center justify-between">
//                 <div>
//                   <p className="font-medium">{h.title}</p>
//                   <p className="text-xs text-muted-foreground">Due: {h.dueDate}</p>
//                 </div>
//                 <Badge className={`border-0 ${h.status === 'pending' ? 'bg-warning/20 text-warning' : h.status === 'submitted' ? 'bg-primary/10 text-primary' : 'bg-emerald-100 text-emerald-700'}`}>
//                   {h.status}{h.grade ? ` (${h.grade})` : ''}
//                 </Badge>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default StudentDashboard;




// import { useEffect, useState } from "react";
// import DashboardLayout from "@/layouts/DashboardLayout";
// import { PageHeader } from "@/components/PageHeader";
// import { StatsCard } from "@/components/StatsCard";
// import { Badge } from "@/components/ui/badge";
// import { useAuth } from "@/context/AuthContext";
// import { BookOpen, CalendarDays, ClipboardList, FileText } from "lucide-react";

// const StudentDashboard = () => {
//   const { user } = useAuth();

//   const [teacher, setTeacher] = useState("");
//   const [schedule, setSchedule] = useState<any[]>([]);
//   const [attendance, setAttendance] = useState<any[]>([]);
//   const [summary, setSummary] = useState<any>({});

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const res = await fetch(
//           "http://localhost:5000/api/student/dashboard",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await res.json();

//         if (data.success) {
//           setTeacher(data.teacher);
//           setSchedule(data.schedule);
//           setAttendance(data.attendance);
//           setSummary(data.summary);
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchDashboard();
//   }, []);

//   const presentCount = attendance.filter(
//     (a) => a.status === "present"
//   ).length;

//   const attendanceRate =
//     attendance.length > 0
//       ? Math.round((presentCount / attendance.length) * 100)
//       : 0;

//   return (
//     <DashboardLayout>
//       <PageHeader
//         title="Student Dashboard"
//         description={`Welcome, ${user?.name}`}
//       />

//       {/* STATS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         <StatsCard
//           title="Assigned Teacher"
//           value={teacher}
//           icon={BookOpen}
//           variant="teal"
//         />

//         <StatsCard
//           title="Classes"
//           value={schedule.length}
//           icon={CalendarDays}
//           variant="gold"
//         />

//         <StatsCard
//           title="Attendance Rate"
//           value={`${attendanceRate}%`}
//           icon={ClipboardList}
//           variant="success"
//         />

//         <StatsCard
//           title="Grade"
//           value={summary.grade || "-"}
//           icon={FileText}
//           variant="default"
//         />
//       </div>

//       {/* SCHEDULE */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div>
//           <h2 className="text-xl font-bold mb-3">Class Schedule</h2>
//           <div className="bg-card rounded-xl shadow-card divide-y">
//             {schedule.map((s, i) => (
//               <div
//                 key={i}
//                 className="p-4 flex justify-between items-center"
//               >
//                 <div>
//                   <p className="font-medium">{s.day}</p>
//                 </div>
//                 <p className="text-sm text-muted-foreground">
//                   {s.time}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* RESULTS SUMMARY */}
//         <div>
//           <h2 className="text-xl font-bold mb-3">Results Summary</h2>

//           <div className="bg-card rounded-xl shadow-card p-5 space-y-3">
//             <div className="flex justify-between">
//               <span>Total Marks</span>
//               <span className="font-bold">
//                 {summary.totalObtained || 0} /{" "}
//                 {summary.totalMax || 0}
//               </span>
//             </div>

//             <div className="flex justify-between">
//               <span>Percentage</span>
//               <span className="font-bold">
//                 {summary.percentage || 0}%
//               </span>
//             </div>

//             <div className="flex justify-between">
//               <span>Grade</span>
//               <Badge className="bg-emerald-100 text-emerald-700">
//                 {summary.grade || "N/A"}
//               </Badge>
//             </div>
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default StudentDashboard;




import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatsCard } from "@/components/StatsCard";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  FileText,
} from "lucide-react";

const StudentDashboard = () => {
  const { user } = useAuth();

  const [teacher, setTeacher] = useState("");
  const [schedule, setSchedule] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>({});
  const [progress, setProgress] = useState(0); // ✅ NEW

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/student/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success) {
          setTeacher(data.teacher);
          setSchedule(data.schedule);
          setAttendance(data.attendance);
          setSummary(data.summary);
          setProgress(data.progress); // 🔥 KEY
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        title="Student Dashboard"
        description={`Welcome, ${user?.name}`}
      />

      {/* ✅ STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Assigned Teacher"
          value={teacher}
          icon={BookOpen}
          variant="teal"
        />

        <StatsCard
          title="Classes"
          value={schedule.length}
          icon={CalendarDays}
          variant="gold"
        />

        {/* 🔥 FIXED ATTENDANCE */}
        <StatsCard
          title="Attendance Progress"
          value={`${progress}%`}
          icon={ClipboardList}
          variant="success"
        />

        <StatsCard
          title="Grade"
          value={summary.grade || "-"}
          icon={FileText}
          variant="default"
        />
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SCHEDULE */}
        <div>
          <h2 className="text-xl font-bold mb-3">Class Schedule</h2>

          <div className="bg-card rounded-xl shadow-card divide-y">
            {schedule.map((s, i) => (
              <div
                key={i}
                className="p-4 flex justify-between items-center"
              >
                <p className="font-medium">{s.day}</p>
                <p className="text-sm text-muted-foreground">
                  {s.time}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RESULTS */}
        <div>
          <h2 className="text-xl font-bold mb-3">Results Summary</h2>

          <div className="bg-card rounded-xl shadow-card p-5 space-y-3">
            <div className="flex justify-between">
              <span>Total Marks</span>
              <span className="font-bold">
                {summary.totalObtained || 0} /{" "}
                {summary.totalMax || 0}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Percentage</span>
              <span className="font-bold">
                {summary.percentage || 0}%
              </span>
            </div>

            <div className="flex justify-between">
              <span>Grade</span>
              <Badge className="bg-emerald-100 text-emerald-700">
                {summary.grade || "N/A"}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* OPTIONAL: Attendance History */}
      <div className="mt-6">
        <h2 className="text-xl font-bold mb-3">Attendance History</h2>

        <div className="bg-card rounded-xl shadow-card divide-y">
          {attendance.map((a, i) => (
            <div
              key={i}
              className="p-4 flex justify-between items-center"
            >
              <p>{a.date}</p>

              <span
                className={`px-3 py-1 rounded-full text-xs ${
                  a.status === "present"
                    ? "bg-green-100 text-green-700"
                    : a.status === "absent"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {a.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
