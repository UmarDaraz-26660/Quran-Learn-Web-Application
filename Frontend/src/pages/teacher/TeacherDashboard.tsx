// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { StatsCard } from '@/components/StatsCard';
// import { DataTable } from '@/components/DataTable';
// import { Badge } from '@/components/ui/badge';
// import { api } from '@/services/api';
// import { useAuth } from '@/context/AuthContext';
// import { GraduationCap, Clock, CalendarDays, User } from 'lucide-react';

// const TeacherDashboard = () => {
//   const { user } = useAuth();
//   const [students, setStudents] = useState<any[]>([]);
//   const [availability, setAvailability] = useState<any[]>([]);
//   const [ptms, setPtms] = useState<any[]>([]);

//   useEffect(() => {
//     api.getStudents().then(setStudents);
//     api.getAvailability().then(setAvailability);
//     api.getPTMs().then(setPtms);
//   }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Teacher Dashboard" description={`Welcome back, ${user?.name}`} />

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         <StatsCard title="My Students" value={students.length} icon={GraduationCap} variant="teal" />
//         <StatsCard title="Available Slots" value={availability.reduce((a, b) => a + b.slots.length, 0)} icon={Clock} variant="gold" />
//         <StatsCard title="PTM Requests" value={ptms.filter(p => p.status === 'pending').length} icon={CalendarDays} variant="default" />
//         <StatsCard title="Profile" value="Active" icon={User} variant="success" />
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//         <div className="bg-card rounded-xl shadow-card p-5">
//           <h3 className="font-display font-bold text-lg mb-4">Profile</h3>
//           <div className="space-y-3">
//             <div className="flex justify-between text-sm"><span className="text-muted-foreground">Name</span><span className="font-medium">{user?.name}</span></div>
//             <div className="flex justify-between text-sm"><span className="text-muted-foreground">Email</span><span className="font-medium">{user?.email}</span></div>
//             <div className="flex justify-between text-sm"><span className="text-muted-foreground">Role</span><Badge className="bg-primary/10 text-primary border-0">Teacher</Badge></div>
//             <div className="flex justify-between text-sm"><span className="text-muted-foreground">Specialization</span><span className="font-medium">Tajweed & Hifz</span></div>
//           </div>
//         </div>

//         <div className="bg-card rounded-xl shadow-card p-5">
//           <h3 className="font-display font-bold text-lg mb-4">Availability Schedule</h3>
//           <div className="space-y-3">
//             {availability.slice(0, 4).map(a => (
//               <div key={a.day} className="flex items-center justify-between">
//                 <span className="text-sm font-medium w-24">{a.day}</span>
//                 <div className="flex flex-wrap gap-1">
//                   {a.slots.map((s: string) => (
//                     <Badge key={s} variant="outline" className="text-xs bg-teal-light border-0">{s}</Badge>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <h2 className="text-xl font-display font-bold mb-3">My Students</h2>
//       <DataTable headers={['Name', 'Progress', 'Current Surah', 'Parent']}>
//         {students.map(s => (
//           <tr key={s.id} className="hover:bg-muted/30 transition-colors">
//             <td className="px-4 py-3 font-medium">{s.name}</td>
//             <td className="px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
//                   <div className="h-full gradient-teal rounded-full" style={{ width: `${s.progress}%` }} />
//                 </div>
//                 <span className="text-xs text-muted-foreground">{s.progress}%</span>
//               </div>
//             </td>
//             <td className="px-4 py-3 text-sm">{s.surah}</td>
//             <td className="px-4 py-3 text-sm text-muted-foreground">{s.parentName}</td>
//           </tr>
//         ))}
//       </DataTable>
//     </DashboardLayout>
//   );
// };

// export default TeacherDashboard;

import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatsCard } from "@/components/StatsCard";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { GraduationCap, Clock, CalendarDays, User } from "lucide-react";

const TeacherDashboard = () => {
  const { user } = useAuth();

  const [students, setStudents] = useState<any[]>([]);
  const [availability, setAvailability] = useState<any[]>([]);
  const [ptms, setPtms] = useState<any[]>([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/teacher/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setStudents(data.students);
        setAvailability(data.availability);
        setPtms(data.ptms);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        title="Teacher Dashboard"
        description={`Welcome back, ${user?.name}`}
      />

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="My Students"
          value={students.length}
          icon={GraduationCap}
          variant="teal"
        />

        <StatsCard
          title="Available Slots"
          value={availability.reduce((a, b) => a + b.slots.length, 0)}
          icon={Clock}
          variant="gold"
        />

        <StatsCard
          title="PTM Requests"
          value={ptms.filter((p) => p.status === "pending").length}
          icon={CalendarDays}
          variant="default"
        />

        <StatsCard
          title="Profile"
          value="Active"
          icon={User}
          variant="success"
        />
      </div>

      {/* PROFILE + AVAILABILITY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* PROFILE */}
        <div className="bg-card rounded-xl shadow-card p-5">
          <h3 className="font-bold text-lg mb-4">Profile</h3>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Name</span>
              <span>{user?.name}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Email</span>
              <span>{user?.email}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Role</span>
              <Badge>Teacher</Badge>
            </div>
          </div>
        </div>

        {/* AVAILABILITY */}
        <div className="bg-card rounded-xl shadow-card p-5">
          <h3 className="font-bold text-lg mb-4">Availability</h3>

          {availability.map((a) => (
            <div key={a.day} className="flex justify-between mb-2">
              <span>{a.day}</span>

              <div className="flex gap-1 flex-wrap">
                {a.slots.map((s: string) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STUDENTS */}
      <h2 className="text-xl font-bold mb-3">My Students</h2>

      <DataTable headers={["Name", "Progress", "Course", "Parent"]}>
        {students.map((s) => (
          <tr key={s.id}>
            <td className="px-4 py-3">{s.name}</td>

            <td className="px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="w-20 h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-full gradient-teal rounded-full"
                    style={{ width: `${s.percentage}%` }}
                  />

                  <span className="text-xs text-muted-foreground">
                    {s.progress}/30
                  </span>
                </div>
                <span>{s.progress}%</span>
              </div>
            </td>

            <td className="px-4 py-3">{s.course || "Not Assigned"}</td>

            <td className="px-4 py-3">{s.parentName || "—"}</td>
          </tr>
        ))}
      </DataTable>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
