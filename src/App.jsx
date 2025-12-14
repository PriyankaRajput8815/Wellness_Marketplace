import React from "react";
import { Routes, Route } from "react-router-dom";

import LoginRegister from "./pages/auth/LoginRegister";
import RoleSelect from "./pages/auth/RoleSelect";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";

// Patient
import PatientDashboard from "./pages/patient/Dashboard";
import PatientProfileSetup from "./pages/patient/ProfileSetup";
import PatientAppointments from "./pages/patient/Appointments";

// Practitioner
import PractitionerDashboard from "./pages/practitioner/Dashboard";
import PractitionerProfileSetup from "./pages/practitioner/ProfileSetup";
import PractitionerRequests from "./pages/practitioner/PatientRequests";

// Guards
import PrivateRoute from "./routes/PrivateRoute";
import RoleBasedRoute from "./routes/RoleBasedRoute";

export default function App() {
  return (
    <>
      {/* Navbar visible on all pages */}
      <Navbar />

      <Routes>
        {/* 🌐 PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/auth/role" element={<RoleSelect />} />

        {/* 🔐 PATIENT */}
        <Route
          path="/patient/profile"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="patient">
                <PatientProfileSetup />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/patient/dashboard"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="patient">
                <PatientDashboard />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/patient/appointments"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="patient">
                <PatientAppointments />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        {/* 🔐 PRACTITIONER */}
        <Route
          path="/practitioner/profile"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="practitioner">
                <PractitionerProfileSetup />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/practitioner/dashboard"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="practitioner">
                <PractitionerDashboard />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/practitioner/requests"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="practitioner">
                <PractitionerRequests />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        {/* ❌ 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}


