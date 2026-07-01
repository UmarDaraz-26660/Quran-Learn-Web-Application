// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { DataTable } from '@/components/DataTable';
// import { Badge } from '@/components/ui/badge';
// import { api } from '@/services/api';

// const statusColors: Record<string, string> = {
//   present: 'bg-emerald-100 text-emerald-700',
//   absent: 'bg-destructive/10 text-destructive',
//   late: 'bg-warning/20 text-warning',
// };

// const ParentAttendance = () => {
//   const [attendance, setAttendance] = useState<any[]>([]);
//   useEffect(() => { api.getAttendance().then(setAttendance); }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Child Attendance" description="View your child's attendance records" />
//       <DataTable headers={['Date', 'Subject', 'Status']}>
//         {attendance.map((a, i) => (
//           <tr key={i} className="hover:bg-muted/30 transition-colors">
//             <td className="px-4 py-3 font-medium">{a.date}</td>
//             <td className="px-4 py-3 text-sm">{a.subject}</td>
//             <td className="px-4 py-3"><Badge className={`border-0 capitalize ${statusColors[a.status]}`}>{a.status}</Badge></td>
//           </tr>
//         ))}
//       </DataTable>
//     </DashboardLayout>
//   );
// };

// export default ParentAttendance;






import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";

const statusColors: Record<string, string> = {
  present: "bg-emerald-100 text-emerald-700",
  absent: "bg-destructive/10 text-destructive",
  late: "bg-warning/20 text-warning",
};

const ParentAttendance = () => {
  const [attendance, setAttendance] = useState<any[]>([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/parent-attendance",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success) {
          setAttendance(data.attendance);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        title="Child Attendance"
        description="Track your child's attendance"
      />

      <div className="bg-card rounded-xl shadow-card overflow-hidden">
        <DataTable headers={["Date", "Student", "Status"]}>
          {attendance.map((a, i) => (
            <tr
              key={i}
              className="hover:bg-muted/30 transition-colors"
            >
              {/* 📅 Date */}
              <td className="px-4 py-3 font-medium">
                {a.date}
              </td>

              {/* 👶 Student */}
              <td className="px-4 py-3 text-sm">
                {a.studentName}
              </td>

              {/* 📊 Status */}
              <td className="px-4 py-3">
                <Badge
                  className={`border-0 capitalize ${statusColors[a.status]}`}
                >
                  {a.status}
                </Badge>
              </td>
            </tr>
          ))}
        </DataTable>
      </div>
    </DashboardLayout>
  );
};

export default ParentAttendance;
