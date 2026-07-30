import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../features/auth/authSlice";

/**
 * Wrap any set of routes that require a logged-in user.
 * Usage:
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/analytics" element={<Analytics />} />
 *   </Route>
 */
const ProtectedRoute = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    // remember where the user was headed so we can send them back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
