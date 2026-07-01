// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { StatsCard } from '@/components/StatsCard';
// import { Badge } from '@/components/ui/badge';
// import { api } from '@/services/api';
// import { useAuth } from '@/context/AuthContext';
// import { GraduationCap, TrendingUp, ClipboardList, CalendarDays } from 'lucide-react';

// const ParentDashboard = () => {
//   const { user } = useAuth();
//   const [students, setStudents] = useState<any[]>([]);
//   const [attendance, setAttendance] = useState<any[]>([]);
//   const [ptms, setPtms] = useState<any[]>([]);

//   useEffect(() => {
//     api.getStudents().then(setStudents);
//     api.getAttendance().then(setAttendance);
//     api.getPTMs().then(setPtms);
//   }, []);

//   const child = students[0];
//   const presentRate = attendance.length ? Math.round((attendance.filter(a => a.status === 'present').length / attendance.length) * 100) : 0;

//   return (
//     <DashboardLayout>
//       <PageHeader title="Parent Dashboard" description={`Welcome, ${user?.name}`} />
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         <StatsCard title="Child" value={child?.name || 'N/A'} icon={GraduationCap} variant="teal" />
//         <StatsCard title="Progress" value={child ? `${child.progress}%` : 'N/A'} icon={TrendingUp} variant="gold" />
//         <StatsCard title="Attendance" value={`${presentRate}%`} icon={ClipboardList} variant="success" />
//         <StatsCard title="Upcoming PTMs" value={ptms.filter(p => p.status === 'approved').length} icon={CalendarDays} variant="default" />
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-card rounded-xl shadow-card p-5">
//           <h3 className="font-display font-bold text-lg mb-4">Child Performance</h3>
//           {child && (
//             <div className="space-y-4">
//               <div className="flex justify-between text-sm"><span className="text-muted-foreground">Current Surah</span><span className="font-medium">{child.surah}</span></div>
//               <div className="flex justify-between text-sm"><span className="text-muted-foreground">Teacher</span><span className="font-medium">{child.teacher}</span></div>
//               <div>
//                 <div className="flex justify-between text-sm mb-1"><span className="text-muted-foreground">Progress</span><span className="font-medium">{child.progress}%</span></div>
//                 <div className="w-full h-3 bg-muted rounded-full overflow-hidden"><div className="h-full gradient-teal rounded-full" style={{ width: `${child.progress}%` }} /></div>
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="bg-card rounded-xl shadow-card p-5">
//           <h3 className="font-display font-bold text-lg mb-4">Recent Attendance</h3>
//           <div className="space-y-2">
//             {attendance.slice(0, 5).map((a, i) => (
//               <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
//                 <div><p className="text-sm font-medium">{a.subject}</p><p className="text-xs text-muted-foreground">{a.date}</p></div>
//                 <Badge className={`border-0 capitalize ${a.status === 'present' ? 'bg-emerald-100 text-emerald-700' : a.status === 'absent' ? 'bg-destructive/10 text-destructive' : 'bg-warning/20 text-warning'}`}>{a.status}</Badge>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default ParentDashboard;



// import { useEffect, useState } from "react";
// import DashboardLayout from "@/layouts/DashboardLayout";
// import { PageHeader } from "@/components/PageHeader";
// import { StatsCard } from "@/components/StatsCard";
// import { Badge } from "@/components/ui/badge";
// import { useAuth } from "@/context/AuthContext";
// import {
//   GraduationCap,
//   TrendingUp,
//   ClipboardList,
//   CalendarDays,
// } from "lucide-react";

// const ParentDashboard = () => {
//   const { user } = useAuth();

//   const [students, setStudents] = useState<any[]>([]);
//   const [attendance, setAttendance] = useState<any[]>([]);
//   const [ptms, setPtms] = useState<any[]>([]);

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const res = await fetch(
//           "http://localhost:5000/api/parent/dashboard",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await res.json();

//         if (data.success) {
//           setStudents(data.students);
//           setAttendance(data.attendance);
//           setPtms(data.ptms);
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     fetchDashboard();
//   }, []);

//   const child = students[0];

//   // ✅ Attendance %
//   const presentRate =
//     attendance.length > 0
//       ? Math.round(
//           (attendance.filter((a) => a.status === "present").length /
//             attendance.length) *
//             100
//         )
//       : 0;

//   return (
//     <DashboardLayout>
//       <PageHeader
//         title="Parent Dashboard"
//         description={`Welcome, ${user?.name}`}
//       />

//       {/* STATS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         <StatsCard
//           title="Child"
//           value={child?.name || "N/A"}
//           icon={GraduationCap}
//           variant="teal"
//         />

//         <StatsCard
//           title="Progress"
//           value={child ? `${child.progress}%` : "N/A"}
//           icon={TrendingUp}
//           variant="gold"
//         />

//         <StatsCard
//           title="Attendance"
//           value={`${presentRate}%`}
//           icon={ClipboardList}
//           variant="success"
//         />

//         <StatsCard
//           title="Upcoming PTMs"
//           value={ptms.filter((p) => p.status === "approved").length}
//           icon={CalendarDays}
//           variant="default"
//         />
//       </div>

//       {/* CONTENT */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//         {/* CHILD PERFORMANCE */}
//         <div className="bg-card rounded-xl shadow-card p-5">
//           <h3 className="font-bold text-lg mb-4">Child Performance</h3>

//           {child && (
//             <div className="space-y-4">
//               <div className="flex justify-between text-sm">
//                 <span className="text-muted-foreground">
//                   Current Surah
//                 </span>
//                 <span className="font-medium">
//                   {child.surah || "N/A"}
//                 </span>
//               </div>

//               <div className="flex justify-between text-sm">
//                 <span className="text-muted-foreground">
//                   Teacher
//                 </span>
//                 <span className="font-medium">
//                   {child.teacher || "N/A"}
//                 </span>
//               </div>

//               <div>
//                 <div className="flex justify-between text-sm mb-1">
//                   <span className="text-muted-foreground">
//                     Progress
//                   </span>
//                   <span className="font-medium">
//                     {child.progress}%
//                   </span>
//                 </div>

//                 <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
//                   <div
//                     className="h-full gradient-teal rounded-full"
//                     style={{ width: `${child.progress}%` }}
//                   />
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* ATTENDANCE */}
//         <div className="bg-card rounded-xl shadow-card p-5">
//           <h3 className="font-bold text-lg mb-4">
//             Recent Attendance
//           </h3>

//           <div className="space-y-2">
//             {attendance.slice(0, 5).map((a, i) => (
//               <div
//                 key={i}
//                 className="flex justify-between items-center py-2 border-b last:border-0"
//               >
//                 <div>
//                   <p className="text-sm font-medium">
//                     {a.subject || "Class"}
//                   </p>
//                   <p className="text-xs text-muted-foreground">
//                     {a.date}
//                   </p>
//                 </div>

//                 <Badge
//                   className={`border-0 capitalize ${
//                     a.status === "present"
//                       ? "bg-emerald-100 text-emerald-700"
//                       : a.status === "absent"
//                       ? "bg-red-100 text-red-700"
//                       : "bg-yellow-100 text-yellow-700"
//                   }`}
//                 >
//                   {a.status}
//                 </Badge>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default ParentDashboard;





import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatsCard } from "@/components/StatsCard";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import {
  GraduationCap,
  TrendingUp,
  FileText,
  CalendarDays,
} from "lucide-react";

const ParentDashboard = () => {
  const { user } = useAuth();

  const [students, setStudents] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>({});
  const [ptms, setPtms] = useState<any[]>([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/parent/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success) {
          setStudents(data.students);
          setSummary(data.summary);
          setPtms(data.ptms);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchDashboard();
  }, []);

  const child = students[0];

  return (
    <DashboardLayout>
      <PageHeader
        title="Parent Dashboard"
        description={`Welcome, ${user?.name}`}
      />

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Child"
          value={child?.name || "N/A"}
          icon={GraduationCap}
          variant="teal"
        />

        <StatsCard
          title="Progress"
          value={child ? `${child.progress}%` : "N/A"}
          icon={TrendingUp}
          variant="gold"
        />

        <StatsCard
          title="Result %"
          value={`${summary.percentage || 0}%`}
          icon={FileText}
          variant="success"
        />

        <StatsCard
          title="Upcoming PTMs"
          value={ptms.length}
          icon={CalendarDays}
          variant="default"
        />
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* CHILD PERFORMANCE */}
        <div className="bg-card rounded-xl shadow-card p-5">
          <h3 className="font-bold text-lg mb-4">Child Performance</h3>

          {child && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Teacher</span>
                <span className="font-medium">{child.teacher}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium">{child.email}</span>
              </div>

              {/* Progress */}
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span className="font-medium">
                    {child.progress}%
                  </span>
                </div>

                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full gradient-teal"
                    style={{ width: `${child.progress}%` }}
                  />
                </div>
              </div>

              {/* RESULT SUMMARY */}
              <div className="pt-3 border-t">
                <div className="flex justify-between text-sm">
                  <span>Total Marks</span>
                  <span className="font-medium">
                    {summary.totalObtained || 0} /{" "}
                    {summary.totalMax || 0}
                  </span>
                </div>

                <div className="flex justify-between text-sm mt-1">
                  <span>Grade</span>
                  <Badge className="bg-emerald-100 text-emerald-700">
                    {summary.grade || "N/A"}
                  </Badge>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* UPCOMING PTMs */}
        <div className="bg-card rounded-xl shadow-card p-5">
          <h3 className="font-bold text-lg mb-4">
            Upcoming PTMs
          </h3>

          {ptms.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No upcoming meetings
            </p>
          ) : (
            <div className="space-y-3">
              {ptms.map((p, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {p.date}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.time}
                    </p>
                  </div>

                  <Badge className="bg-blue-100 text-blue-700">
                    Scheduled
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
};

export default ParentDashboard;
