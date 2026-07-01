// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { DataTable } from '@/components/DataTable';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { api } from '@/services/api';
// import { CheckCircle, XCircle } from 'lucide-react';

// const TeacherAttendance = () => {
//   const [students, setStudents] = useState<any[]>([]);
//   useEffect(() => { api.getStudents().then(setStudents); }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Mark Attendance" description="Record daily attendance for your students" />
//       <DataTable headers={['Student', 'Surah', 'Status', 'Actions']}>
//         {students.map(s => (
//           <tr key={s.id} className="hover:bg-muted/30 transition-colors">
//             <td className="px-4 py-3 font-medium">{s.name}</td>
//             <td className="px-4 py-3 text-sm">{s.surah}</td>
//             <td className="px-4 py-3"><Badge className="bg-muted text-muted-foreground border-0">Not Marked</Badge></td>
//             <td className="px-4 py-3">
//               <div className="flex gap-2">
//                 <Button size="sm" variant="ghost" className="text-emerald-600 hover:bg-emerald-50"><CheckCircle className="h-4 w-4 mr-1" /> Present</Button>
//                 <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10"><XCircle className="h-4 w-4 mr-1" /> Absent</Button>
//               </div>
//             </td>
//           </tr>
//         ))}
//       </DataTable>
//     </DashboardLayout>
//   );
// };

// export default TeacherAttendance;



// with backend



import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle } from "lucide-react";

const TeacherAttendance = () => {
  const [students, setStudents] = useState<any[]>([]);
  const token = localStorage.getItem("token");
  

  // ✅ Fetch students
  const fetchStudents = async () => {
    const res = await fetch(
      "http://localhost:5000/api/teacher-attendance",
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
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ✅ Mark attendance
  const markAttendance = async (studentId: number, status: string) => {
    await fetch("http://localhost:5000/api/teacher-attendance/mark", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ studentId, status }),
    });

    fetchStudents(); // refresh
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Mark Attendance"
        description="Record daily attendance for your students"
      />

      <DataTable headers={["Student", "Course", "Status", "Actions"]}>
        {students.map((s) => (
          <tr key={s.id} className="hover:bg-muted/30 transition-colors">
            <td className="px-4 py-3 font-medium">{s.name}</td>

            <td className="px-4 py-3 text-sm">
              {s.course || "Not Assigned"}
            </td>

            <td className="px-4 py-3">
              {s.status ? (
                <Badge
                  className={
                    s.status === "present"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }
                >
                  {s.status}
                </Badge>
              ) : (
                <Badge className="bg-muted text-muted-foreground">
                  Not Marked
                </Badge>
              )}
            </td>

            <td className="px-4 py-3">
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => markAttendance(s.id, "present")}
                  className="text-emerald-600 hover:bg-emerald-50"
                >
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Present
                </Button>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => markAttendance(s.id, "absent")}
                  className="text-red-600 hover:bg-red-50"
                >
                  <XCircle className="h-4 w-4 mr-1" />
                  Absent
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </DataTable>
    </DashboardLayout>
  );
};

export default TeacherAttendance;
