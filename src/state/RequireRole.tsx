import { Navigate, Outlet } from "react-router-dom";
import type { Role } from "../types";
import { useAuth } from "./auth";

export default function RequireRole({ role }: { role: Role }) {
  const { hasRole } = useAuth();
  if (!hasRole(role)) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
