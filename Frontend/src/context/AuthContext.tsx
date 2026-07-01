


// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   ReactNode,
// } from "react";

// export type UserRole = "admin" | "teacher" | "student" | "parent";

// export interface User {
//   id: number;
//   name: string;
//   email: string;
//   role: UserRole;
// }

// interface AuthContextType {
//   user: User | null;

//   login: (
//     email: string,
//     password: string
//   ) => Promise<{ success: boolean; error?: string }>;

//   register: (
//     name: string,
//     email: string,
//     password: string,
//     role: UserRole,
//     courseId?: string | null
//   ) => Promise<{ success: boolean; error?: string }>;

//   logout: () => void;

//   isAuthenticated: boolean;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = () => {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used within AuthProvider");
//   return ctx;
// };

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);

//   /* 🔹 Load user from localStorage */
//   useEffect(() => {
//     const storedUser = localStorage.getItem("quran_user");

//     if (!storedUser || storedUser === "undefined") {
//       localStorage.removeItem("quran_user");
//       return;
//     }

//     try {
//       const parsedUser: User = JSON.parse(storedUser);
//       setUser(parsedUser);
//     } catch {
//       localStorage.removeItem("quran_user");
//     }
//   }, []);

//   /* 🔹 LOGIN */
//   const login = async (email: string, password: string) => {
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (data.success && data.user) {
//         setUser(data.user);
//         localStorage.setItem("quran_user", JSON.stringify(data.user));
//         localStorage.setItem("token", data.token);
//         return { success: true };
//       }

//       return { success: false, error: data.error };
//     } catch {
//       return { success: false, error: "Server error" };
//     }
//   };

//   /* 🔹 REGISTER */
//   const register = async (
//     name: string,
//     email: string,
//     password: string,
//     role: UserRole,
//     courseId?: string | null
//   ) => {
//     try {
//       const res = await fetch("http://localhost:5000/api/auth/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name,
//           email,
//           password,
//           role,
//           courseId,
//         }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         return { success: true };
//       } else {
//         return { success: false, error: data.error };
//       }
//     } catch (err) {
//       console.error(err);
//       return { success: false, error: "Server error" };
//     }
//   };

//   /* 🔹 LOGOUT */
//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("quran_user");
//     localStorage.removeItem("token");
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         login,
//         register, // ✅ ADDED
//         logout,
//         isAuthenticated: !!user,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };




import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export type UserRole = "admin" | "teacher" | "student" | "parent";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (
    email: string,
    password: string,
    isAdmin?: boolean
  ) => Promise<{ success: boolean; error?: string }>;
  register: (
    name: string,
    email: string,
    password: string,
    role: UserRole,
    course_id?: string | null
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  /* 🔹 Load user from localStorage */
  useEffect(() => {
    const storedUser = localStorage.getItem("quran_user");

    if (storedUser && storedUser !== "undefined") {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("quran_user");
      }
    }
  }, []);

  /* 🔐 LOGIN (admin + normal) */
  const login = async (
    email: string,
    password: string,
    isAdmin = false
  ) => {
    try {
      const url = isAdmin
        ? "http://localhost:5000/api/admin/login"
        : "http://localhost:5000/api/auth/login";

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success && data.user) {
        setUser(data.user); // 🔥 FIX
        localStorage.setItem("quran_user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        return { success: true };
      }

      return { success: false, error: data.error };
    } catch {
      return { success: false, error: "Server error" };
    }
  };

  /* 📝 REGISTER */
  const register = async (
    name: string,
    email: string,
    password: string,
    role: UserRole,
    course_id?: string | null
  ) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role, course_id }),
      });

      const data = await res.json();

      if (data.success) {
        setUser(data.user);
        localStorage.setItem("quran_user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        return { success: true };
      }

      return { success: false, error: data.error };
    } catch {
      return { success: false, error: "Server error" };
    }
  };

  /* 🔓 LOGOUT */
  const logout = () => {
    setUser(null);
    localStorage.removeItem("quran_user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};