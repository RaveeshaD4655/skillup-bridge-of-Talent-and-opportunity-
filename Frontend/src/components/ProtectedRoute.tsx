import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole?: string;
}

const ProtectedRoute = ({ children, allowedRole }: ProtectedRouteProps) => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRole && user?.role !== allowedRole) {
    const redirectMap: Record<string, string> = {
      student: "/student-dashboard",
      company: "/company-dashboard",
      university: "/university-dashboard",
    };
    return <Navigate to={redirectMap[user!.role] || "/login"} replace />;
  }
  return <>{children}</>;
};

export default ProtectedRoute;
