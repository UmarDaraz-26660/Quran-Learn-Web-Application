




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "@/context/AuthContext";

// const AdminLogin = () => {
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {
//     const res = await login(email, password, true); // 🔥 admin login

//     if (res.success) {
//       navigate("/admin");
//     } else {
//       alert(res.error);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen">
//       <h2 className="text-xl mb-4">Admin Login</h2>

//       <input
//         type="email"
//         placeholder="Email"
//         className="border p-2 mb-2"
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         className="border p-2 mb-2"
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <button onClick={handleLogin} className="bg-blue-500 text-white p-2">
//         Login
//       </button>
//     </div>
//   );
// };

// export default AdminLogin;




import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { BookOpen } from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await login(email, password, true);

    if (res.success) {
      navigate("/admin");
    } else {
      alert(res.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/40 to-background px-4">

      {/* Card */}
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl p-8 backdrop-blur-md">

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center shadow-md mb-3">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold font-display">
            Admin Panel
          </h2>
          <p className="text-sm text-muted-foreground">
            Secure login for administrators
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">

          <input
            type="email"
            placeholder="Admin Email"
            className="w-full border border-border bg-background px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-border bg-background px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full py-2 rounded-lg gradient-teal text-white font-medium hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md"
          >
            Login to Dashboard
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Quran Learn Admin
        </div>

      </div>
    </div>
  );
};

export default AdminLogin;