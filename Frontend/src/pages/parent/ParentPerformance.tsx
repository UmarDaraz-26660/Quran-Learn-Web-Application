// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { api } from '@/services/api';
// import { TrendingUp, BookOpen } from 'lucide-react';

// const ParentPerformance = () => {
//   const [students, setStudents] = useState<any[]>([]);
//   useEffect(() => { api.getStudents().then(setStudents); }, []);

//   const child = students[0];

//   return (
//     <DashboardLayout>
//       <PageHeader title="Child Performance" description="Track your child's Quran learning progress" />
//       {child && (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="bg-card rounded-xl shadow-card p-6">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center">
//                 <BookOpen className="h-6 w-6 text-primary-foreground" />
//               </div>
//               <div>
//                 <h3 className="font-display font-bold text-lg">{child.name}</h3>
//                 <p className="text-sm text-muted-foreground">Student</p>
//               </div>
//             </div>
//             <div className="space-y-3">
//               <div className="flex justify-between text-sm"><span className="text-muted-foreground">Teacher</span><span className="font-medium">{child.teacher}</span></div>
//               <div className="flex justify-between text-sm"><span className="text-muted-foreground">Current Surah</span><span className="font-medium">{child.surah}</span></div>
//               <div className="flex justify-between text-sm"><span className="text-muted-foreground">Email</span><span className="font-medium">{child.email}</span></div>
//             </div>
//           </div>
//           <div className="bg-card rounded-xl shadow-card p-6">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
//                 <TrendingUp className="h-6 w-6 text-primary-foreground" />
//               </div>
//               <div>
//                 <h3 className="font-display font-bold text-lg">Learning Progress</h3>
//                 <p className="text-sm text-muted-foreground">Overall completion</p>
//               </div>
//             </div>
//             <div className="mt-4">
//               <div className="flex justify-between mb-2"><span className="text-sm text-muted-foreground">Progress</span><span className="text-sm font-bold">{child.progress}%</span></div>
//               <div className="w-full h-4 bg-muted rounded-full overflow-hidden"><div className="h-full gradient-teal rounded-full transition-all" style={{ width: `${child.progress}%` }} /></div>
//             </div>
//           </div>
//         </div>
//       )}
//     </DashboardLayout>
//   );
// };

// export default ParentPerformance;


import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { TrendingUp, BookOpen } from "lucide-react";

const ParentPerformance = () => {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/parent-performance",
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

    fetchPerformance();
  }, []);

  const child = students[0]; // single child assumption

  return (
    <DashboardLayout>
      <PageHeader
        title="Child Performance"
        description="Track your child's Quran learning progress"
      />

      {child && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 👤 CHILD INFO */}
          <div className="bg-card rounded-xl shadow-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{child.name}</h3>
                <p className="text-sm text-muted-foreground">Student</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Teacher</span>
                <span className="font-medium">{child.teacher}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium">{child.email}</span>
              </div>
            </div>
          </div>

          {/* 📊 PROGRESS (SAME AS STUDENT DASHBOARD) */}
          <div className="bg-card rounded-xl shadow-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-lg">
                  Attendance Progress
                </h3>
                <p className="text-sm text-muted-foreground">
                  Auto updated from teacher attendance
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  Progress
                </span>
                <span className="text-sm font-bold">
                  {child.progress}%
                </span>
              </div>

              <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full gradient-teal rounded-full transition-all"
                  style={{ width: `${child.progress}%` }}
                />
              </div>
            </div>
          </div>

        </div>
      )}
    </DashboardLayout>
  );
};

export default ParentPerformance;