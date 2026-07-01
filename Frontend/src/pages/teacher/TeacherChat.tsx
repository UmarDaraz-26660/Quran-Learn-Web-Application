// import { useEffect, useState } from "react";
// import DashboardLayout from "@/layouts/DashboardLayout";

// const TeacherChat = () => {
//   const [parents, setParents] = useState<any[]>([]);
//   const [selectedParent, setSelectedParent] = useState<any>(null);
//   const [messages, setMessages] = useState<any[]>([]);
//   const [text, setText] = useState("");

//   const token = localStorage.getItem("token");

//   // ✅ Fetch parents
//   useEffect(() => {
//     fetch("http://localhost:5000/api/chat/parents", {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then((res) => res.json())
//       .then((data) => setParents(data.parents || []));
//   }, []);

//   // ✅ Fetch messages
//   const loadMessages = (parentId: number) => {
//     fetch(`http://localhost:5000/api/chat/${parentId}`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then((res) => res.json())
//       .then((data) => setMessages(data.messages || []));
//   };

//   // ✅ Select parent
//   const handleSelect = (p: any) => {
//     setSelectedParent(p);
//     loadMessages(p.id);
//   };

//   // ✅ Send message
//   const sendMessage = async () => {
//     if (!text.trim()) return;

//     await fetch("http://localhost:5000/api/chat/send", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         receiverId: selectedParent.id,
//         message: text,
//       }),
//     });

//     setText("");
//     loadMessages(selectedParent.id);
//   };

//   return (
//     <DashboardLayout>
//       <div className="grid grid-cols-4 h-[80vh] bg-card rounded-xl shadow-card overflow-hidden">

//         {/* LEFT: Parents */}
//         <div className="border-r p-4 space-y-2">
//           <h3 className="font-bold mb-2">Parents</h3>

//           {parents.map((p) => (
//             <div
//               key={p.id}
//               onClick={() => handleSelect(p)}
//               className="p-2 rounded cursor-pointer hover:bg-muted"
//             >
//               {p.name}
//             </div>
//           ))}
//         </div>

//         {/* RIGHT: CHAT */}
//         <div className="col-span-3 flex flex-col">

//           {/* HEADER */}
//           <div className="p-4 border-b font-semibold">
//             {selectedParent ? selectedParent.name : "Select Parent"}
//           </div>

//           {/* MESSAGES */}
//           <div className="flex-1 p-4 overflow-y-auto space-y-2">
//             {messages.map((m, i) => (
//               <div
//                 key={i}
//                 className={`p-2 rounded max-w-xs ${
//                   m.sender_id === selectedParent?.id
//                     ? "bg-gray-200"
//                     : "bg-teal-500 text-white ml-auto"
//                 }`}
//               >
//                 {m.message}
//               </div>
//             ))}
//           </div>

//           {/* INPUT */}
//           {selectedParent && (
//             <div className="p-3 border-t flex gap-2">
//               <input
//                 value={text}
//                 onChange={(e) => setText(e.target.value)}
//                 placeholder="Type message..."
//                 className="flex-1 border rounded px-3 py-2"
//               />
//               <button
//                 onClick={sendMessage}
//                 className="bg-teal-600 text-white px-4 rounded"
//               >
//                 Send
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default TeacherChat;



import { useEffect, useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { MessageSquare, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const TeacherChat = () => {
  const [parents, setParents] = useState<any[]>([]);
  const [selectedParent, setSelectedParent] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  // ✅ Fetch parents
  useEffect(() => {
    fetch("http://localhost:5000/api/chat/parents", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setParents(data.parents || []));
  }, []);

  // ✅ Fetch messages
  const fetchMessages = async (parentId: number) => {
    const res = await fetch(
      `http://localhost:5000/api/chat/${parentId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();
    if (data.success) setMessages(data.messages);
  };

  // ✅ Auto refresh
  useEffect(() => {
    if (!selectedParent) return;

    fetchMessages(selectedParent.id);

    const interval = setInterval(() => {
      fetchMessages(selectedParent.id);
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedParent]);

  // ✅ Send message
  const sendMessage = async () => {
    if (!text.trim() || !selectedParent) return;

    await fetch("http://localhost:5000/api/chat/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        receiverId: selectedParent.id,
        message: text,
      }),
    });

    setText("");
    fetchMessages(selectedParent.id);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Messages"
        description="Communicate with parents"
      />

      <div className="grid grid-cols-4 gap-4">

        {/* 👥 LEFT: Parent List */}
        <div className="bg-card rounded-xl shadow-card p-4 space-y-2">
          <h3 className="font-bold mb-2">Parents</h3>

          {parents.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedParent(p)}
              className={`p-2 rounded cursor-pointer transition ${
                selectedParent?.id === p.id
                  ? "bg-teal-100 text-teal-700"
                  : "hover:bg-muted"
              }`}
            >
              {p.name}
            </div>
          ))}
        </div>

        {/* 💬 RIGHT: CHAT */}
        <div className="col-span-3">
          <div className="bg-card rounded-xl shadow-card overflow-hidden max-w-2xl mx-auto">

            {/* HEADER */}
            <div className="p-4 border-b bg-teal-light">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full gradient-teal flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 text-primary-foreground" />
                </div>

                <div>
                  <p className="font-medium text-sm">
                    {selectedParent?.name || "Select Parent"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Parent
                  </p>
                </div>
              </div>
            </div>

            {/* MESSAGES */}
            <div className="p-4 space-y-4 min-h-[300px] max-h-[400px] overflow-y-auto">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${
                    m.sender_id === selectedParent?.id
                      ? "justify-start"
                      : "justify-end"
                  }`}
                >
                  <div
                    className={`max-w-[75%] rounded-xl px-4 py-2 ${
                      m.sender_id === selectedParent?.id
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
            {selectedParent && (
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
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TeacherChat;