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

// const StudentAttendance = () => {
//   const [attendance, setAttendance] = useState<any[]>([]);
//   useEffect(() => { api.getAttendance().then(setAttendance); }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Attendance History" description="Track your class attendance" />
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

// export default StudentAttendance;



import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";

const statusColors: Record<string, string> = {
  present: "bg-emerald-100 text-emerald-700",
  absent: "bg-destructive/10 text-destructive",
  late: "bg-yellow-100 text-yellow-700",
};

const StudentAttendance = () => {
  const [attendance, setAttendance] = useState<any[]>([]);

  const fetchAttendance = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/student-attendance",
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
      console.error("Fetch Attendance Error:", err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        title="Attendance History"
        description="Track your class attendance"
      />

      <div className="bg-card rounded-2xl shadow-card overflow-hidden">
        <DataTable headers={["Date", "Course", "Status"]}>
          {attendance.length > 0 ? (
            attendance.map((a, i) => (
              <tr
                key={i}
                className="hover:bg-muted/30 transition-colors"
              >
                {/* 📅 Date */}
                <td className="px-4 py-3 font-medium">
                  {new Date(a.date).toLocaleDateString()}
                </td>

                {/* 📚 Course */}
                <td className="px-4 py-3 text-sm">
                  {a.subject || "—"}
                </td>

                {/* 📊 Status */}
                <td className="px-4 py-3">
                  <Badge
                    className={`border-0 capitalize ${
                      statusColors[a.status] || "bg-gray-100"
                    }`}
                  >
                    {a.status}
                  </Badge>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                className="text-center py-6 text-muted-foreground"
              >
                No attendance records found
              </td>
            </tr>
          )}
        </DataTable>
      </div>
    </DashboardLayout>
  );
};

export default StudentAttendance;
