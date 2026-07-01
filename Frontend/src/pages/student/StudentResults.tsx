// import { useEffect, useState } from "react";
// import DashboardLayout from "@/layouts/DashboardLayout";
// import { PageHeader } from "@/components/PageHeader";
// import { DataTable } from "@/components/DataTable";
// import { Badge } from "@/components/ui/badge";

// const typeColors: Record<string, string> = {
//   assignment: "bg-blue-100 text-blue-700",
//   quiz: "bg-purple-100 text-purple-700",
//   mid: "bg-yellow-100 text-yellow-700",
//   final: "bg-green-100 text-green-700",
// };

// const StudentResults = () => {
//   const [results, setResults] = useState<any[]>([]);
//   const token = localStorage.getItem("token");

//   // ✅ Fetch Results
//   const fetchResults = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/results", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await res.json();

//       if (data.success) {
//         setResults(data.results);
//       }
//     } catch (err) {
//       console.error("Fetch error:", err);
//     }
//   };

//   useEffect(() => {
//     fetchResults();
//   }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader
//         title="My Results"
//         description="View your assignments, quizzes, and exams"
//       />

//       <div className="bg-card rounded-2xl shadow-card overflow-hidden">
//         <DataTable
//           headers={[
//             "Type",
//             "Title",
//             "Marks",
//             "Total",
//             "Percentage",
//             "Date",
//           ]}
//         >
//           {results.map((r) => {
//             const percentage = ((r.marks / r.total) * 100).toFixed(1);

//             return (
//               <tr key={r.id} className="hover:bg-muted/30">
//                 {/* Type */}
//                 <td className="px-4 py-3">
//                   <Badge className={typeColors[r.type]}>
//                     {r.type}
//                   </Badge>
//                 </td>

//                 {/* Title */}
//                 <td className="px-4 py-3 font-medium">
//                   {r.title || "-"}
//                 </td>

//                 {/* Marks */}
//                 <td className="px-4 py-3 font-semibold">
//                   {r.marks}
//                 </td>

//                 {/* Total */}
//                 <td className="px-4 py-3">{r.total}</td>

//                 {/* Percentage */}
//                 <td className="px-4 py-3 text-sm font-medium text-primary">
//                   {percentage}%
//                 </td>

//                 {/* Date */}
//                 <td className="px-4 py-3 text-xs text-muted-foreground">
//                   {new Date(r.created_at).toLocaleDateString()}
//                 </td>
//               </tr>
//             );
//           })}
//         </DataTable>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default StudentResults;




import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";

const gradeColors: any = {
  "A+": "bg-green-100 text-green-700",
  A: "bg-emerald-100 text-emerald-700",
  B: "bg-blue-100 text-blue-700",
  C: "bg-yellow-100 text-yellow-700",
  F: "bg-red-100 text-red-700",
};

const StudentResults = () => {
  const [results, setResults] = useState<any[]>([]);
  const token = localStorage.getItem("token");

  const fetchResults = async () => {
    const res = await fetch("http://localhost:5000/api/results", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (data.success) setResults(data.results);
  };

  useEffect(() => {
    fetchResults();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader title="My Results" description="Your performance" />

      <DataTable
        headers={["Type", "Marks", "Total", "Percentage", "Grade"]}
      >
        {results.map((r) => (
          <tr key={r.id}>
            <td>{r.type}</td>
            <td>{r.marks}</td>
            <td>{r.total}</td>
            <td>{r.percentage}%</td>
            <td>
              <Badge className={gradeColors[r.grade]}>
                {r.grade}
              </Badge>
            </td>
          </tr>
        ))}
      </DataTable>
    </DashboardLayout>
  );
};

export default StudentResults;