import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

// Layout
import Navbar from "./components/Navbar";

// Public Pages
import Home from "./pages/Home";
import LoginRegister from "./pages/auth/LoginRegister";
import RoleSelect from "./pages/auth/RoleSelect";
import NotFound from "./pages/NotFound";

// Patient Pages
import PatientDashboard from "./pages/patient/Dashboard";
import PatientProfileSetup from "./pages/patient/ProfileSetup";
import Orders from "./pages/patient/Orders";
import SessionHistory from "./pages/patient/SessionHistory";
import AIRecommendations from "./pages/patient/AIRecommendation";
import PractitionerDetail from "./pages/patient/PractitionerDetail";

// Practitioner Pages
import PractitionerDashboard from "./pages/practitioner/Dashboard";
import PractitionerProfileSetup from "./pages/practitioner/ProfileSetup";
import PractitionerRequests from "./pages/practitioner/PatientRequests";
import PractitionerSessionHistory from "./pages/practitioner/SessionHistory";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminPractitioners from "./pages/admin/AdminPractitioners";
import AdminOrders from "./pages/admin/AdminOrders";

// Common
import PractitionersList from "./pages/PractitionersList";
import Store from "./pages/Store";
import Cart from "./pages/Cart";
import Forum from "./pages/Forum";

// Guards
import PrivateRoute from "./routes/PrivateRoute";
import RoleBasedRoute from "./routes/RoleBasedRoute";

export default function App() {
  const { user } = useAuth();

  return (
    <CartProvider>
      <Navbar />

      <Routes>
        {/* ---------------- PUBLIC ---------------- */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginRegister />} />

        {/* Role selection after login */}
        <Route
          path="/auth/role"
          element={
            <PrivateRoute>
              <RoleSelect />
            </PrivateRoute>
          }
        />

        {/* ---------------- COMMON ---------------- */}
        <Route
          path="/practitioners-list"
          element={
            <PrivateRoute>
              <PractitionersList />
            </PrivateRoute>
          }
        />

        <Route
          path="/forum"
          element={
            <PrivateRoute>
              <Forum />
            </PrivateRoute>
          }
        />

        <Route
          path="/store"
          element={
            <PrivateRoute>
              <Store />
            </PrivateRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />

        {/* ---------------- PATIENT ---------------- */}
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
          path="/patient/orders"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="patient">
                <Orders />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/patient/sessions"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="patient">
                <SessionHistory />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/patient/recommendations"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="patient">
                <AIRecommendations />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/patient/practitioner/:id"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="patient">
                <PractitionerDetail />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        {/* ---------------- PRACTITIONER ---------------- */}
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
          path="/practitioner/requests"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="practitioner">
                <PractitionerRequests />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/practitioner/sessions"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="practitioner">
                <PractitionerSessionHistory />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        {/* ---------------- ADMIN ---------------- */}
        <Route path="/admin" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="admin">
                <AdminDashboard />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/products"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="admin">
                <AdminProducts />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/practitioners"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="admin">
                <AdminPractitioners />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <PrivateRoute>
              <RoleBasedRoute role="admin">
                <AdminOrders />
              </RoleBasedRoute>
            </PrivateRoute>
          }
        />

        {/* ---------------- FALLBACK ---------------- */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </CartProvider>
  );
}

