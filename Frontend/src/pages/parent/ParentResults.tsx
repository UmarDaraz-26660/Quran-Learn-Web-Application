import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";

const ParentResults = () => {
  const [results, setResults] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>({});
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/parent-results",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (data.success) {
          setResults(data.results);
          setSummary(data.summary);
          setStudentName(data.studentName);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchResults();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        title="Child Results"
        description={`Performance of ${studentName}`}
      />

      {/* 🔥 SUMMARY CARD */}
      <div className="bg-card rounded-xl shadow-card p-6 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-lg font-bold">
              {summary.totalObtained || 0} / {summary.totalMax || 0}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Percentage</p>
            <p className="text-lg font-bold">
              {summary.percentage || 0}%
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Grade</p>
            <Badge className="bg-emerald-100 text-emerald-700 text-sm">
              {summary.grade || "N/A"}
            </Badge>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            <Badge className="bg-blue-100 text-blue-700 text-sm">
              {summary.percentage >= 50 ? "Pass" : "Fail"}
            </Badge>
          </div>
        </div>
      </div>

      {/* 📊 RESULTS TABLE */}
      <div className="bg-card rounded-xl shadow-card overflow-hidden">
        <DataTable headers={["Type", "Marks", "Total", "Percentage"]}>
          {results.map((r, i) => {
            const percent = ((r.marks / r.total) * 100).toFixed(1);

            return (
              <tr key={i} className="hover:bg-muted/30">
                <td className="px-4 py-3 capitalize font-medium">
                  {r.type}
                </td>

                <td className="px-4 py-3">{r.marks}</td>

                <td className="px-4 py-3">{r.total}</td>

                <td className="px-4 py-3">
                  <span className="text-sm font-semibold">
                    {percent}%
                  </span>
                </td>
              </tr>
            );
          })}
        </DataTable>
      </div>
    </DashboardLayout>
  );
};

export default ParentResults;