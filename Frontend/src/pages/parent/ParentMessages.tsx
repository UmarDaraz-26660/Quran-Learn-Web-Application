// import DashboardLayout from '@/layouts/DashboardLayout';
// import { PageHeader } from '@/components/PageHeader';
// import { MessageSquare, Send } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';

// const messages = [
//   { from: 'teacher', name: 'Ahmed Ali', text: 'Yusuf is doing great with his Tajweed lessons!', time: '2:30 PM' },
//   { from: 'parent', name: 'You', text: 'Thank you! We practice daily at home.', time: '2:35 PM' },
//   { from: 'teacher', name: 'Ahmed Ali', text: 'That\'s wonderful. Please focus on Surah Al-Baqarah verses 1-20 this week.', time: '2:40 PM' },
// ];

// const ParentMessages = () => {
//   return (
//     <DashboardLayout>
//       <PageHeader title="Messages" description="Communicate with your child's teacher" />
//       <div className="bg-card rounded-xl shadow-card overflow-hidden max-w-2xl">
//         <div className="p-4 border-b bg-teal-light">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-full gradient-teal flex items-center justify-center">
//               <MessageSquare className="h-4 w-4 text-primary-foreground" />
//             </div>
//             <div>
//               <p className="font-medium text-sm">Ahmed Ali</p>
//               <p className="text-xs text-muted-foreground">Tajweed & Hifz Teacher</p>
//             </div>
//           </div>
//         </div>
//         <div className="p-4 space-y-4 min-h-[300px]">
//           {messages.map((m, i) => (
//             <div key={i} className={`flex ${m.from === 'parent' ? 'justify-end' : 'justify-start'}`}>
//               <div className={`max-w-[75%] rounded-xl px-4 py-2 ${m.from === 'parent' ? 'gradient-teal text-primary-foreground' : 'bg-muted'}`}>
//                 <p className="text-sm">{m.text}</p>
//                 <p className={`text-xs mt-1 ${m.from === 'parent' ? 'opacity-70' : 'text-muted-foreground'}`}>{m.time}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="p-4 border-t flex gap-2">
//           <Input placeholder="Type a message..." className="flex-1" />
//           <Button className="gradient-teal text-primary-foreground border-0"><Send className="h-4 w-4" /></Button>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default ParentMessages;


import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ParentMessages = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [teacher, setTeacher] = useState<any>(null);
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  // ✅ Fetch teacher
  const fetchTeacher = async () => {
    const res = await fetch("http://localhost:5000/api/parent-chat/teacher", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (data.success) setTeacher(data.teacher);
  };

  // ✅ Fetch messages
  const fetchMessages = async () => {
    const res = await fetch("http://localhost:5000/api/parent-chat/messages", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (data.success) setMessages(data.messages);
  };

  useEffect(() => {
    fetchTeacher();
    fetchMessages();

    // 🔁 auto refresh (simple polling)
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  // ✅ Send message
  const sendMessage = async () => {
    if (!text.trim()) return;

    await fetch("http://localhost:5000/api/parent-chat/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ message: text }),
    });

    setText("");
    fetchMessages();
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Messages"
        description="Communicate with your child's teacher"
      />

      <div className="bg-card rounded-xl shadow-card overflow-hidden max-w-2xl">

        {/* HEADER */}
        <div className="p-4 border-b bg-teal-light">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full gradient-teal flex items-center justify-center">
              <MessageSquare className="h-4 w-4 text-primary-foreground" />
            </div>

            <div>
              <p className="font-medium text-sm">
                {teacher?.name || "Teacher"}
              </p>
              <p className="text-xs text-muted-foreground">
                Quran Teacher
              </p>
            </div>
          </div>
        </div>

        {/* MESSAGES */}
        <div className="p-4 space-y-4 min-h-[300px]">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.sender_id === teacher?.id
                  ? "justify-start"
                  : "justify-end"
              }`}
            >
              <div
                className={`max-w-[75%] rounded-xl px-4 py-2 ${
                  m.sender_id === teacher?.id
                    ? "bg-muted"
                    : "gradient-teal text-primary-foreground"
                }`}
              >
                <p className="text-sm">{m.message}</p>
                <p className="text-xs mt-1 opacity-70">
                  {new Date(m.created_at).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="p-4 border-t flex gap-2">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1"
          />

          <Button
            onClick={sendMessage}
            className="gradient-teal text-primary-foreground border-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ParentMessages;
