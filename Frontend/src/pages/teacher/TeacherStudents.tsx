// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { DataTable } from '@/components/DataTable';
// import { api } from '@/services/api';

// const TeacherStudents = () => {
//   const [students, setStudents] = useState<any[]>([]);
//   useEffect(() => { api.getStudents().then(setStudents); }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="My Students" description="View and manage your assigned students" />
//       <DataTable headers={['Name', 'Email', 'Progress', 'Surah', 'Parent']}>
//         {students.map(s => (
//           <tr key={s.id} className="hover:bg-muted/30 transition-colors">
//             <td className="px-4 py-3 font-medium">{s.name}</td>
//             <td className="px-4 py-3 text-sm text-muted-foreground">{s.email}</td>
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

// export default TeacherStudents;

// with backend 



import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";

const TeacherStudents = () => {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/teachers/students",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success) {
          setStudents(data.students);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchStudents();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        title="My Students"
        description="Manage your students and track their progress"
      />

      <div className="bg-card rounded-2xl shadow-card overflow-hidden">
        <DataTable
          headers={["Student", "Contact", "Progress", "Course", "Parent"]}
        >
          {students.map((s) => (
            <tr
              key={s.id}
              className="hover:bg-muted/30 transition-all duration-200"
            >
              {/* 👤 Student */}
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-teal flex items-center justify-center text-white font-bold">
                    {s.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{s.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ID: {s.id}
                    </p>
                  </div>
                </div>
              </td>

              {/* 📧 Email */}
              <td className="px-4 py-4 text-sm text-muted-foreground">
                {s.email}
              </td>

              {/* 📊 Progress */}
              <td className="px-4 py-4">
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-teal rounded-full transition-all"
                      style={{ width: `${s.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {s.progress}%
                  </span>
                </div>
              </td>

              {/* 📚 Course (NEW PREMIUM BADGE) */}
              <td className="px-4 py-4">
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-teal-100 text-teal-700">
                  {s.course || "No Course"}
                </span>
              </td>

              {/* 👨‍👩‍👧 Parent */}
              <td className="px-4 py-4 text-sm text-muted-foreground">
                {s.parentName ? (
                  <span className="px-2 py-1 bg-gray-100 rounded-md">
                    {s.parentName}
                  </span>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </DashboardLayout>
  );
};

export default TeacherStudents;