import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCurrentUser, selectIsAuthenticated } from "../features/auth/authSlice";

/**
 * Wrap routes that require BOTH authentication and a specific role.
 * Usage:
 *   <Route element={<RoleRoute allowedRoles={["admin"]} />}>
 *     <Route path="/admin" element={<AdminPage />} />
 *   </Route>
 */
const RoleRoute = ({ allowedRoles = [] }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const hasAccess = allowedRoles.length === 0 || allowedRoles.includes(user?.role);

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
