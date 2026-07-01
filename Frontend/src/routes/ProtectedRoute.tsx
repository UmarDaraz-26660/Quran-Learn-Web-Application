
// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useAuth, UserRole } from "@/context/AuthContext";

// interface ProtectedRouteProps {
//   children: React.ReactNode;
//   allowedRoles: UserRole[];
// }

// export const ProtectedRoute = ({
//   children,
//   allowedRoles,
// }: ProtectedRouteProps) => {
//   const { user, isAuthenticated } = useAuth();

//   /* 🔒 Not logged in */
//   if (!isAuthenticated || !user) {
//     return allowedRoles.includes("admin") ? (
//       <Navigate to="/admin-login" replace />
//     ) : (
//       <Navigate to="/login" replace />
//     );
//   }

//   /* ⛔ Wrong role */
//   if (!allowedRoles.includes(user.role)) {
//     return <Navigate to={`/${user.role}`} replace />;
//   }

//   return <>{children}</>;
// };




import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth, UserRole } from "@/context/AuthContext";

interface Props {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export const ProtectedRoute = ({ children, allowedRoles }: Props) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return allowedRoles.includes("admin") ? (
      <Navigate to="/admin-login" replace />
    ) : (
      <Navigate to="/login" replace />
    );
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return <>{children}</>;
};