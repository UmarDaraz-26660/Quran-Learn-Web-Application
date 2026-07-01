import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { Plus, CheckCircle, XCircle } from "lucide-react";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  completed: "bg-blue-100 text-blue-700",
};

const PTMPage = () => {
  const { user } = useAuth();
  const [ptms, setPtms] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    studentId: "",
    date: "",
    time: "",
  });

  const token = localStorage.getItem("token");

  const isParent = user?.role === "parent";
  const isTeacher = user?.role === "teacher";

  // ✅ Fetch PTMs
  const fetchPTMs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/ptm", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setPtms(data.ptms);
      } else {
        console.log("Failed to fetch PTMs");
      }
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchPTMs();
  }, []);

  // ✅ Create PTM (Teacher only)
  const createPTM = async () => {
    if (!form.studentId || !form.date || !form.time) {
      alert("Please fill all fields");
      return;
    }

    try {
      await fetch("http://localhost:5000/api/ptm/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      setShowModal(false);

      setForm({
        studentId: "",
        date: "",
        time: "",
      });

      fetchPTMs();
    } catch (err) {
      console.log("Create error:", err);
    }
  };

  // ✅ Update Status (Parent + Teacher)
  const updateStatus = async (id: number, status: string) => {
    try {
      await fetch("http://localhost:5000/api/ptm/update-status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, status }),
      });

      fetchPTMs();
    } catch (err) {
      console.log("Update error:", err);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Parent-Teacher Meetings"
        description="Manage PTM sessions"
        actions={
          isTeacher && (
            <Button onClick={() => setShowModal(true)}>
              <Plus className="h-4 w-4 mr-1" />
              Create PTM
            </Button>
          )
        }
      />

      <DataTable
        headers={[
          "Parent",
          "Teacher",
          "Student",
          "Date",
          "Status",
          "Actions",
        ]}
      >
        {ptms.length === 0 ? (
          <tr>
            <td colSpan={6} className="text-center py-6 text-gray-500">
              No PTM requests found
            </td>
          </tr>
        ) : (
          ptms.map((p) => (
            <tr key={p.id} className="hover:bg-muted/30">
              <td className="px-4 py-3">{p.parent}</td>
              <td className="px-4 py-3">{p.teacher}</td>
              <td className="px-4 py-3">{p.student}</td>
              <td className="px-4 py-3">
                {p.date} {p.time}
              </td>

              <td className="px-4 py-3">
                <Badge className={statusColors[p.status]}>
                  {p.status}
                </Badge>
              </td>

              <td className="px-4 py-3">
                {(isTeacher || isParent) && (
                  <div className="flex gap-2">
                    {p.status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => updateStatus(p.id, "approved")}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>

                        <Button
                          size="sm"
                          onClick={() => updateStatus(p.id, "rejected")}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </>
                    )}

                    {p.status === "approved" && (
                      <Button
                        size="sm"
                        onClick={() => updateStatus(p.id, "completed")}
                      >
                        Complete
                      </Button>
                    )}
                  </div>
                )}
              </td>
            </tr>
          ))
        )}
      </DataTable>

      {/* ✅ MODAL (Teacher Only) */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Create PTM"
      >
        <div className="space-y-4">
          <div>
            <Label>Student ID</Label>
            <Input
              placeholder="Enter student ID"
              value={form.studentId}
              onChange={(e) =>
                setForm({ ...form, studentId: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Date</Label>
            <Input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Time</Label>
            <Input
              type="time"
              value={form.time}
              onChange={(e) =>
                setForm({ ...form, time: e.target.value })
              }
            />
          </div>

          <Button onClick={createPTM} className="w-full">
            Create PTM
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default PTMPage;