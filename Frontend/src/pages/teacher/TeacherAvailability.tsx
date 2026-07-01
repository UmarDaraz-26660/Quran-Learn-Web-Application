// import { useEffect, useState } from 'react';
// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { api } from '@/services/api';
// import { Plus, X } from 'lucide-react';

// const TeacherAvailability = () => {
//   const [availability, setAvailability] = useState<any[]>([]);
//   useEffect(() => { api.getAvailability().then(setAvailability); }, []);

//   return (
//     <DashboardLayout>
//       <PageHeader title="Availability" description="Manage your available time slots" actions={<Button className="gradient-teal text-primary-foreground border-0"><Plus className="h-4 w-4 mr-1" /> Add Slot</Button>} />
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {availability.map(a => (
//           <div key={a.day} className="bg-card rounded-xl shadow-card p-5">
//             <h3 className="font-display font-bold mb-3">{a.day}</h3>
//             <div className="flex flex-wrap gap-2">
//               {a.slots.map((s: string) => (
//                 <Badge key={s} variant="outline" className="bg-teal-light border-0 gap-1 pr-1">
//                   {s}
//                   <button className="ml-1 text-muted-foreground hover:text-destructive"><X className="h-3 w-3" /></button>
//                 </Badge>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </DashboardLayout>
//   );
// };

// export default TeacherAvailability;



// with backend


import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";

const TeacherAvailability = () => {
  const [availability, setAvailability] = useState<any[]>([]);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");

  const token = localStorage.getItem("token");

  // ✅ Fetch availability
  const fetchAvailability = async () => {
    const res = await fetch("http://localhost:5000/api/teacher-availability", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setAvailability(data);
  };

  useEffect(() => {
    fetchAvailability();
  }, []);

  // ✅ Add slot
  const addSlot = async () => {
    if (!day || !slot) return alert("Enter day & slot");

    await fetch("http://localhost:5000/api/teacher-availability/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ day, slot }),
    });

    setDay("");
    setSlot("");
    fetchAvailability();
  };

  // ✅ Delete slot
  const deleteSlot = async (day: string, slot: string) => {
    await fetch("http://localhost:5000/api/teacher-availability/delete", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ day, slot }),
    });

    fetchAvailability();
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Availability"
        description="Manage your available time slots"
      />

      {/* ADD SLOT UI */}
      <div className="flex gap-3 mb-6">
        <input
          placeholder="Day (e.g Monday)"
          className="border p-2 rounded w-40"
          value={day}
          onChange={(e) => setDay(e.target.value)}
        />

        <input
          placeholder="Slot (e.g 5PM - 6PM)"
          className="border p-2 rounded w-48"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
        />

        <Button onClick={addSlot} className="gradient-teal text-white">
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
      </div>

      {/* LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {availability.map((a) => (
          <div key={a.day} className="bg-card rounded-xl shadow-card p-5">
            <h3 className="font-bold mb-3">{a.day}</h3>

            <div className="flex flex-wrap gap-2">
              {a.slots.map((s: string) => (
                <Badge key={s} className="flex items-center gap-1">
                  {s}
                  <button onClick={() => deleteSlot(a.day, s)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default TeacherAvailability;
