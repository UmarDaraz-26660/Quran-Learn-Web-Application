// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { api } from '@/services/api';
// import { CalendarDays } from 'lucide-react';

// const StudentSchedule = () => {
//   const [schedule, setSchedule] = useState<any[]>([]);
//   useEffect(() => { api.getSchedule().then(setSchedule); }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Class Schedule" description="Your weekly Quran classes" />
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {schedule.map((s, i) => (
//           <div key={i} className="bg-card rounded-xl shadow-card p-5 hover:shadow-card-hover transition-shadow">
//             <div className="flex items-start gap-3">
//               <div className="w-10 h-10 rounded-lg gradient-teal flex items-center justify-center flex-shrink-0">
//                 <CalendarDays className="h-5 w-5 text-primary-foreground" />
//               </div>
//               <div>
//                 <h3 className="font-display font-bold">{s.subject}</h3>
//                 <p className="text-sm text-muted-foreground">{s.teacher}</p>
//                 <p className="text-sm font-medium mt-2">{s.day}</p>
//                 <p className="text-xs text-muted-foreground">{s.time}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </DashboardLayout>
//   );
// };

// export default StudentSchedule;



import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { CalendarDays } from "lucide-react";

const StudentSchedule = () => {
  const [schedule, setSchedule] = useState<any[]>([]);

  const fetchSchedule = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/student-schedule",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (data.success) {
        setSchedule(data.schedule);
      }
    } catch (err) {
      console.error("Schedule Error:", err);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        title="Class Schedule"
        description="Your weekly Quran classes"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {schedule.length > 0 ? (
          schedule.map((s, i) => (
            <div
              key={i}
              className="bg-card rounded-xl shadow-card p-5 hover:shadow-card-hover transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg gradient-teal flex items-center justify-center">
                  <CalendarDays className="h-5 w-5 text-primary-foreground" />
                </div>

                <div>
                  {/* 📚 Course */}
                  <h3 className="font-display font-bold">
                    {s.course || "Quran Class"}
                  </h3>

                  {/* 👨‍🏫 Teacher */}
                  <p className="text-sm text-muted-foreground">
                    {s.teacher || "No Teacher"}
                  </p>

                  {/* 📅 Day */}
                  <p className="text-sm font-medium mt-2">
                    {s.day}
                  </p>

                  {/* ⏰ Time */}
                  <p className="text-xs text-muted-foreground">
                    {s.time}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-muted-foreground py-10">
            No schedule available
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentSchedule;