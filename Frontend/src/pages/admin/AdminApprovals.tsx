// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { DataTable } from '@/components/DataTable';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { api } from '@/services/api';
// import { CheckCircle, XCircle } from 'lucide-react';

// const AdminApprovals = () => {
//   const [teachers, setTeachers] = useState<any[]>([]);
//   useEffect(() => { api.getTeachers().then(t => setTeachers(t.filter(x => x.status === 'pending'))); }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Teacher Approvals" description="Review and approve pending teacher registrations" />
//       {teachers.length === 0 ? (
//         <div className="bg-card rounded-xl shadow-card p-8 text-center">
//           <p className="text-muted-foreground">No pending approvals</p>
//         </div>
//       ) : (
//         <DataTable headers={['Name', 'Email', 'Specialization', 'Actions']}>
//           {teachers.map(t => (
//             <tr key={t.id} className="hover:bg-muted/30">
//               <td className="px-4 py-3 font-medium">{t.name}</td>
//               <td className="px-4 py-3 text-sm text-muted-foreground">{t.email}</td>
//               <td className="px-4 py-3 text-sm">{t.specialization}</td>
//               <td className="px-4 py-3">
//                 <div className="flex gap-2">
//                   <Button size="sm" variant="ghost" className="text-emerald-600 hover:bg-emerald-50"><CheckCircle className="h-4 w-4 mr-1" /> Approve</Button>
//                   <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10"><XCircle className="h-4 w-4 mr-1" /> Reject</Button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </DataTable>
//       )}
//     </DashboardLayout>
//   );
// };


// export default AdminApprovals;





// with backend integration
import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle } from "lucide-react";

const AdminApprovals = () => {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  /* =========================
     🔹 FETCH DATA
  ========================= */
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/admin/approvals",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      setTeachers(data.teachers || []);
      setStudents(data.students || []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* =========================
     ✅ APPROVE TEACHER
  ========================= */
  const approveTeacher = async (id: number) => {
    const token = localStorage.getItem("token");

    await fetch(
      `http://localhost:5000/api/admin/approve-teacher/${id}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchData(); // refresh
  };

  /* =========================
     ❌ REJECT TEACHER
  ========================= */
  const rejectTeacher = async (id: number) => {
    const token = localStorage.getItem("token");

    await fetch(
      `http://localhost:5000/api/admin/reject-teacher/${id}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchData();
  };

  /* =========================
     💰 APPROVE PAYMENT
  ========================= */
  const approvePayment = async (id: number) => {
    const token = localStorage.getItem("token");

    await fetch(
      `http://localhost:5000/api/admin/approve-payment/${id}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchData();
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Admin Approvals"
        description="Manage teachers and student payments"
      />

      {loading ? (
        <div className="text-center py-10 text-muted-foreground">
          Loading...
        </div>
      ) : (
        <div className="space-y-10">
          {/* =========================
              🎓 TEACHER APPROVALS
          ========================= */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              Teacher Approvals
            </h2>

            {teachers.length === 0 ? (
              <p className="text-muted-foreground">
                No teachers found
              </p>
            ) : (
              <DataTable
                headers={[
                  "Name",
                  "Email",
                  "Status",
                  "Actions",
                ]}
              >
                {teachers.map((t) => (
                  <tr key={t.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">
                      {t.name}
                    </td>

                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {t.email}
                    </td>

                    <td className="px-4 py-3">
                      <Badge
                        className={
                          t.status === "approved"
                            ? "bg-emerald-100 text-emerald-700"
                            : t.status === "rejected"
                            ? "bg-red-100 text-red-600"
                            : "bg-yellow-100 text-yellow-700"
                        }
                      >
                        {t.status || "pending"}
                      </Badge>
                    </td>

                    <td className="px-4 py-3">
                      {t.status === "pending" && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-emerald-600 hover:bg-emerald-50"
                            onClick={() =>
                              approveTeacher(t.id)
                            }
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>

                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() =>
                              rejectTeacher(t.id)
                            }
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
            )}
          </div>

          {/* =========================
              💰 STUDENT PAYMENTS
          ========================= */}
          <div>
            <h2 className="text-xl font-bold mb-4">
              Student Payments
            </h2>

            {students.length === 0 ? (
              <p className="text-muted-foreground">
                No students found
              </p>
            ) : (
              <DataTable
                headers={[
                  "Name",
                  "Email",
                  "Payment Status",
                  "Actions",
                ]}
              >
                {students.map((s) => (
                  <tr key={s.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">
                      {s.name}
                    </td>

                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {s.email}
                    </td>

                    <td className="px-4 py-3">
                      <Badge
                        className={
                          s.is_paid
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-600"
                        }
                      >
                        {s.is_paid ? "Paid" : "Unpaid"}
                      </Badge>
                    </td>

                    <td className="px-4 py-3">
                      {!s.is_paid && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-emerald-600 hover:bg-emerald-50"
                          onClick={() =>
                            approvePayment(s.id)
                          }
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Mark Paid
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </DataTable>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminApprovals;