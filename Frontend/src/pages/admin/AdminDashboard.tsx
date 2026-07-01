// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { StatsCard } from '@/components/StatsCard';
// import { DataTable } from '@/components/DataTable';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { api } from '@/services/api';
// import { Users, GraduationCap, UserCheck, Clock, CheckCircle, XCircle } from 'lucide-react';

// const AdminDashboard = () => {
//   const [stats, setStats] = useState({ teachers: 0, students: 0, parents: 0, pendingApprovals: 0 });
//   const [teachers, setTeachers] = useState<any[]>([]);
//   const [students, setStudents] = useState<any[]>([]);

//   useEffect(() => {
//     api.getStats().then(setStats);
//     api.getTeachers().then(setTeachers);
//     api.getStudents().then(setStudents);
//   }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Admin Dashboard" description="Manage your Quran learning platform" />
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
//         <StatsCard title="Total Teachers" value={stats.teachers} icon={Users} variant="teal" />
//         <StatsCard title="Total Students" value={stats.students} icon={GraduationCap} variant="gold" />
//         <StatsCard title="Total Parents" value={stats.parents} icon={UserCheck} variant="success" />
//         <StatsCard title="Pending Approvals" value={stats.pendingApprovals} icon={Clock} variant="default" description="Teachers awaiting approval" />
//       </div>

//       <div className="space-y-6">
//         <div>
//           <h2 className="text-xl font-display font-bold mb-3">Teacher Approvals</h2>
//           <DataTable headers={['Name', 'Email', 'Specialization', 'Status', 'Actions']}>
//             {teachers.map(t => (
//               <tr key={t.id} className="hover:bg-muted/30 transition-colors">
//                 <td className="px-4 py-3 font-medium">{t.name}</td>
//                 <td className="px-4 py-3 text-sm text-muted-foreground">{t.email}</td>
//                 <td className="px-4 py-3 text-sm">{t.specialization}</td>
//                 <td className="px-4 py-3">
//                   <Badge variant={t.status === 'approved' ? 'default' : 'secondary'} className={t.status === 'approved' ? 'bg-emerald-100 text-emerald-700 border-0' : 'bg-warning/20 text-warning border-0'}>
//                     {t.status}
//                   </Badge>
//                 </td>
//                 <td className="px-4 py-3">
//                   {t.status === 'pending' && (
//                     <div className="flex gap-2">
//                       <Button size="sm" variant="ghost" className="text-emerald-600 hover:bg-emerald-50"><CheckCircle className="h-4 w-4 mr-1" /> Approve</Button>
//                       <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10"><XCircle className="h-4 w-4 mr-1" /> Reject</Button>
//                     </div>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </DataTable>
//         </div>

//         <div>
//           <h2 className="text-xl font-display font-bold mb-3">All Students</h2>
//           <DataTable headers={['Name', 'Email', 'Teacher', 'Progress', 'Current Surah']}>
//             {students.map(s => (
//               <tr key={s.id} className="hover:bg-muted/30 transition-colors">
//                 <td className="px-4 py-3 font-medium">{s.name}</td>
//                 <td className="px-4 py-3 text-sm text-muted-foreground">{s.email}</td>
//                 <td className="px-4 py-3 text-sm">{s.teacher}</td>
//                 <td className="px-4 py-3">
//                   <div className="flex items-center gap-2">
//                     <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
//                       <div className="h-full gradient-teal rounded-full" style={{ width: `${s.progress}%` }} />
//                     </div>
//                     <span className="text-xs text-muted-foreground">{s.progress}%</span>
//                   </div>
//                 </td>
//                 <td className="px-4 py-3 text-sm">{s.surah}</td>
//               </tr>
//             ))}
//           </DataTable>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default AdminDashboard;

import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatsCard } from "@/components/StatsCard";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  GraduationCap,
  UserCheck,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

const BASE_URL = "http://localhost:5000/api/admin";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    teachers: 0,
    students: 0,
    parents: 0,
    pendingApprovals: 0,
  });

  const [teachers, setTeachers] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);

  const token = localStorage.getItem("token");

  // ================= FETCH DATA =================
  useEffect(() => {
    fetchStats();
    fetchTeachers();
    fetchStudents();
  }, []);

  const fetchStats = async () => {
    const res = await fetch(`${BASE_URL}/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setStats(data);
  };

  const fetchTeachers = async () => {
    const res = await fetch(`${BASE_URL}/teachers`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTeachers(data);
  };

  const fetchStudents = async () => {
    const res = await fetch(`${BASE_URL}/students`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setStudents(data);
  };

  // ================= APPROVE =================
  const approveTeacher = async (id: number) => {
    await fetch(`${BASE_URL}/approve-teacher/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchTeachers();
    fetchStats();
  };

  // ================= REJECT =================
  const rejectTeacher = async (id: number) => {
    await fetch(`${BASE_URL}/reject-teacher/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchTeachers();
    fetchStats();
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Admin Dashboard"
        description="Manage your Quran learning platform"
      />

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Teachers"
          value={stats.teachers}
          icon={Users}
          variant="teal"
        />
        <StatsCard
          title="Total Students"
          value={stats.students}
          icon={GraduationCap}
          variant="gold"
        />
        <StatsCard
          title="Total Parents"
          value={stats.parents}
          icon={UserCheck}
          variant="success"
        />
        <StatsCard
          title="Pending Approvals"
          value={stats.pendingApprovals}
          icon={Clock}
          variant="default"
          description="Teachers awaiting approval"
        />
      </div>

      {/* ================= TABLES ================= */}
      <div className="space-y-6">
        {/* 🔥 TEACHER APPROVALS */}
        <div>
          <h2 className="text-xl font-display font-bold mb-3">
            Teacher Approvals
          </h2>

          <DataTable headers={["Name", "Email", "Status", "Actions"]}>
            {teachers.map((t) => (
              <tr key={t.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium">{t.name}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {t.email}
                </td>

                <td className="px-4 py-3">
                  <Badge
                    className={
                      t.status === "approved"
                        ? "bg-emerald-100 text-emerald-700"
                        : t.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }
                  >
                    {t.status}
                  </Badge>
                </td>

                <td className="px-4 py-3">
                  {t.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-emerald-600 hover:bg-emerald-50"
                        onClick={() => approveTeacher(t.id)}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>

                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:bg-destructive/10"
                        onClick={() => rejectTeacher(t.id)}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </DataTable>
        </div>

        {/* 🔥 STUDENTS */}
        <div>
          <h2 className="text-xl font-display font-bold mb-3">All Students</h2>

          <DataTable
            headers={["Name", "Email", "Teacher", "Progress", "Course"]}
          >
            {students.map((s) => (
              <tr key={s.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {s.email}
                </td>
                <td className="px-4 py-3 text-sm">{s.teacher || "N/A"}</td>

                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full gradient-teal rounded-full"
                        style={{ width: `${s.progress || 0}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {s.progress || 0}%
                    </span>
                  </div>
                </td>

                <td className="px-4 py-3 text-sm">
                  {s.course || "Not Assigned"}
                </td>
              </tr>
            ))}
          </DataTable>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
