// import { useEffect, useState } from "react";
// import DashboardLayout from "@/layouts/DashboardLayout";
// import { PageHeader } from "@/components/PageHeader";
// import { DataTable } from "@/components/DataTable";
// import { Button } from "@/components/ui/button";
// import { Modal } from "@/components/Modal";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useAuth } from "@/context/AuthContext";

// const ResultsPage = () => {
//   const { user } = useAuth();

//   const [results, setResults] = useState<any[]>([]);
//   const [students, setStudents] = useState<any[]>([]);
//   const [showModal, setShowModal] = useState(false);

//   const [form, setForm] = useState({
//     studentId: "",
//     type: "assignment",
//     title: "",
//     marks: "",
//     total: "",
//   });

//   const token = localStorage.getItem("token");

//   const isTeacher = user?.role === "teacher";

//   // ✅ Fetch results
//   const fetchResults = async () => {
//     const res = await fetch("http://localhost:5000/api/results", {
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     const data = await res.json();
//     if (data.success) setResults(data.results);
//   };

//   // ✅ Fetch students (for dropdown)
//   const fetchStudents = async () => {
//     const res = await fetch("http://localhost:5000/api/teachers/students", {
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     const data = await res.json();
//     if (data.success) setStudents(data.students);
//   };

//   useEffect(() => {
//     fetchResults();
//     if (isTeacher) fetchStudents();
//   }, []);

//   // ✅ Add result
//   const addResult = async () => {
//     await fetch("http://localhost:5000/api/results/add", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify(form),
//     });

//     setShowModal(false);
//     fetchResults();
//   };

//   return (
//     <DashboardLayout>
//       <PageHeader
//         title="Results"
//         description="Assignments, quizzes, mids & finals"
//         actions={
//           isTeacher && (
//             <Button onClick={() => setShowModal(true)}>
//               Add Result
//             </Button>
//           )
//         }
//       />

//       <DataTable
//         headers={[
//           "Student",
//           "Type",
//           "Title",
//           "Marks",
//           "Total",
//           "Date",
//         ]}
//       >
//         {results.map((r) => (
//           <tr key={r.id}>
//             <td className="px-4 py-3">{r.student}</td>
//             <td className="px-4 py-3 capitalize">{r.type}</td>
//             <td className="px-4 py-3">{r.title}</td>
//             <td className="px-4 py-3 font-semibold">{r.marks}</td>
//             <td className="px-4 py-3">{r.total}</td>
//             <td className="px-4 py-3 text-sm">
//               {new Date(r.created_at).toLocaleDateString()}
//             </td>
//           </tr>
//         ))}
//       </DataTable>

//       {/* ✅ MODAL */}
//       <Modal
//         open={showModal}
//         onClose={() => setShowModal(false)}
//         title="Add Result"
//       >
//         <div className="space-y-4">
//           {/* Student Dropdown */}
//           <div>
//             <Label>Student</Label>
//             <select
//               className="w-full border p-2 rounded mt-1"
//               onChange={(e) =>
//                 setForm({ ...form, studentId: e.target.value })
//               }
//             >
//               <option value="">Select Student</option>
//               {students.map((s) => (
//                 <option key={s.id} value={s.id}>
//                   {s.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Type */}
//           <div>
//             <Label>Type</Label>
//             <select
//               className="w-full border p-2 rounded mt-1"
//               onChange={(e) =>
//                 setForm({ ...form, type: e.target.value })
//               }
//             >
//               <option value="assignment">Assignment</option>
//               <option value="quiz">Quiz</option>
//               <option value="mid">Mid</option>
//               <option value="final">Final</option>
//             </select>
//           </div>

//           {/* Title */}
//           <div>
//             <Label>Title</Label>
//             <Input
//               placeholder="e.g. Surah Baqarah Test"
//               onChange={(e) =>
//                 setForm({ ...form, title: e.target.value })
//               }
//             />
//           </div>

//           {/* Marks */}
//           <div>
//             <Label>Marks</Label>
//             <Input
//               type="number"
//               onChange={(e) =>
//                 setForm({ ...form, marks: e.target.value })
//               }
//             />
//           </div>

//           {/* Total */}
//           <div>
//             <Label>Total</Label>
//             <Input
//               type="number"
//               onChange={(e) =>
//                 setForm({ ...form, total: e.target.value })
//               }
//             />
//           </div>

//           <Button onClick={addResult} className="w-full">
//             Submit
//           </Button>
//         </div>
//       </Modal>
//     </DashboardLayout>
//   );
// };

// export default ResultsPage;



import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { Badge } from "@/components/ui/badge";

const gradeColors: any = {
  "A+": "bg-green-100 text-green-700",
  A: "bg-emerald-100 text-emerald-700",
  B: "bg-blue-100 text-blue-700",
  C: "bg-yellow-100 text-yellow-700",
  F: "bg-red-100 text-red-700",
};

const ResultsPage = () => {
  const { user } = useAuth();
  const [results, setResults] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    studentId: "",
    type: "assignment",
    title: "",
    marks: "",
    total: "",
  });

  const token = localStorage.getItem("token");

  const fetchResults = async () => {
    const res = await fetch("http://localhost:5000/api/results", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) setResults(data.results);
  };

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/api/teachers/students", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) setStudents(data.students);
  };

  useEffect(() => {
    fetchResults();
    if (user?.role === "teacher") fetchStudents();
  }, []);

  const addResult = async () => {
    await fetch("http://localhost:5000/api/results/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    setShowModal(false);
    fetchResults();
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Results"
        description="Manage student performance"
        actions={
          user?.role === "teacher" && (
            <Button onClick={() => setShowModal(true)}>Add Result</Button>
          )
        }
      />

      <DataTable
        headers={[
          "Student",
          "Type",
          "Marks",
          "Total",
          "Percentage",
          "Grade",
        ]}
      >
        {results.map((r) => (
          <tr key={r.id}>
            <td>{r.student}</td>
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

      {/* MODAL */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add Result">
        <div className="space-y-4">
          <select onChange={(e) => setForm({ ...form, studentId: e.target.value })}>
            <option>Select Student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          <select onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="assignment">Assignment</option>
            <option value="quiz">Quiz</option>
            <option value="mid">Mid</option>
            <option value="final">Final</option>
          </select>

          <Input placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input type="number" placeholder="Marks" onChange={(e) => setForm({ ...form, marks: e.target.value })} />
          <Input type="number" placeholder="Total" onChange={(e) => setForm({ ...form, total: e.target.value })} />

          <Button onClick={addResult}>Submit</Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default ResultsPage;