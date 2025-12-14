import React from "react";
import { Navigate } from "react-router-dom";

export default function RoleBasedRoute({ role, children }) {
  const userRole = localStorage.getItem("role");

  if (userRole !== role) {
    // If user role doesn't match, redirect to login
    return <Navigate to="/login" replace />;
  }

  return children;
}
