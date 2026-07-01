// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { DataTable } from '@/components/DataTable';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { mockTeachers, mockStudents, mockParents } from '@/services/mockData';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// const AdminUsers = () => {
//   return (
//     <DashboardLayout>
//       <PageHeader title="User Management" description="View and manage all platform users" />
//       <Tabs defaultValue="teachers">
//         <TabsList className="mb-4">
//           <TabsTrigger value="teachers">Teachers ({mockTeachers.length})</TabsTrigger>
//           <TabsTrigger value="students">Students ({mockStudents.length})</TabsTrigger>
//           <TabsTrigger value="parents">Parents ({mockParents.length})</TabsTrigger>
//         </TabsList>
//         <TabsContent value="teachers">
//           <DataTable headers={['Name', 'Email', 'Specialization', 'Students', 'Status']}>
//             {mockTeachers.map(t => (
//               <tr key={t.id} className="hover:bg-muted/30"><td className="px-4 py-3 font-medium">{t.name}</td><td className="px-4 py-3 text-sm text-muted-foreground">{t.email}</td><td className="px-4 py-3 text-sm">{t.specialization}</td><td className="px-4 py-3 text-sm">{t.students}</td><td className="px-4 py-3"><Badge className={`border-0 ${t.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-warning/20 text-warning'}`}>{t.status}</Badge></td></tr>
//             ))}
//           </DataTable>
//         </TabsContent>
//         <TabsContent value="students">
//           <DataTable headers={['Name', 'Email', 'Teacher', 'Progress']}>
//             {mockStudents.map(s => (
//               <tr key={s.id} className="hover:bg-muted/30"><td className="px-4 py-3 font-medium">{s.name}</td><td className="px-4 py-3 text-sm text-muted-foreground">{s.email}</td><td className="px-4 py-3 text-sm">{s.teacher}</td><td className="px-4 py-3 text-sm">{s.progress}%</td></tr>
//             ))}
//           </DataTable>
//         </TabsContent>
//         <TabsContent value="parents">
//           <DataTable headers={['Name', 'Email', 'Children']}>
//             {mockParents.map(p => (
//               <tr key={p.id} className="hover:bg-muted/30"><td className="px-4 py-3 font-medium">{p.name}</td><td className="px-4 py-3 text-sm text-muted-foreground">{p.email}</td><td className="px-4 py-3 text-sm">{p.children.join(', ')}</td></tr>
//             ))}
//           </DataTable>
//         </TabsContent>
//       </Tabs>
//     </DashboardLayout>
//   );
// };

// export default AdminUsers;



import { useEffect, useState } from "react";

import DashboardLayout from '@/layouts/DashboardLayout';
import { PageHeader } from '@/components/PageHeader';
import { DataTable } from '@/components/DataTable';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const BASE_URL = "http://localhost:5000/api/admin-users";

const AdminUsers = () => {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [parents, setParents] = useState<any[]>([]);

  const token = localStorage.getItem("token");

  // ✅ FETCH DATA
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const [tRes, sRes, pRes] = await Promise.all([
          fetch(`${BASE_URL}/teachers`, {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch(`${BASE_URL}/students`, {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch(`${BASE_URL}/parents`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        const tData = tRes.ok ? await tRes.json() : [];
        const sData = sRes.ok ? await sRes.json() : [];
        const pData = pRes.ok ? await pRes.json() : [];

        setTeachers(tData);
        setStudents(sData);
        setParents(pData);

      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchUsers();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader title="User Management" description="View and manage all platform users" />

      <Tabs defaultValue="teachers">

        {/* ✅ TABS HEADER */}
        <TabsList className="mb-4">
          <TabsTrigger value="teachers">
            Teachers ({teachers.length})
          </TabsTrigger>

          <TabsTrigger value="students">
            Students ({students.length})
          </TabsTrigger>

          <TabsTrigger value="parents">
            Parents ({parents.length})
          </TabsTrigger>
        </TabsList>

        {/* ================= TEACHERS ================= */}
        <TabsContent value="teachers">
          <DataTable headers={['Name', 'Email','Students', 'Status']}>
            {teachers.map(t => (
              <tr key={t.id} className="hover:bg-muted/30">

                <td className="px-4 py-3 font-medium">{t.name}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{t.email}</td>
                <td className="px-4 py-3 text-sm">{t.students}</td>

                <td className="px-4 py-3">
                  <Badge
                    className={
                      t.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-700'
                        : t.status === 'rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }
                  >
                    {t.status || 'pending'}
                  </Badge>
                </td>

              </tr>
            ))}
          </DataTable>
        </TabsContent>

        {/* ================= STUDENTS ================= */}
        <TabsContent value="students">
          <DataTable headers={['Name', 'Email', 'Teacher', 'Progress']}>
            {students.map(s => (
              <tr key={s.id} className="hover:bg-muted/30">

                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{s.email}</td>
                <td className="px-4 py-3 text-sm">{s.teacher || 'Not Assigned'}</td>
                <td className="px-4 py-3 text-sm">{s.progress || 0}%</td>

              </tr>
            ))}
          </DataTable>
        </TabsContent>

        {/* ================= PARENTS ================= */}
        <TabsContent value="parents">
          <DataTable headers={['Name', 'Email', 'Children']}>
            {parents.map(p => (
              <tr key={p.id} className="hover:bg-muted/30">

                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{p.email}</td>

                <td className="px-4 py-3 text-sm">
                  {p.children && p.children.length > 0
                    ? p.children.join(", ")
                    : "No children"}
                </td>

              </tr>
            ))}
          </DataTable>
        </TabsContent>

      </Tabs>
    </DashboardLayout>
  );
};

export default AdminUsers;
