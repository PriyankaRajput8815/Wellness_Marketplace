// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import LoginRegister from "./pages/auth/LoginRegister";
import RoleSelect from "./pages/auth/RoleSelect";

// Store / Cart
import Store from "./pages/Store";
import Orders from "./pages/patient/Orders";
import Cart from "./pages/Cart";

//Forum
import Forum from "./pages/Forum";

// Patient
import PatientDashboard from "./pages/patient/Dashboard";
import PatientProfileSetup from "./pages/patient/ProfileSetup";
import SessionHistory from "./pages/patient/SessionHistory";
import AIRecommendations from "./pages/patient/AIRecommendation";
import PractitionerDetail from "./pages/patient/PractitionerDetail";

// Practitioner
import PractitionerDashboard from "./pages/practitioner/Dashboard";
import PractitionerProfileSetup from "./pages/practitioner/ProfileSetup";
import PractitionerRequests from "./pages/practitioner/PatientRequests";
import PractitionerSessionHistory from "./pages/practitioner/SessionHistory";

//Admin
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
// List
import PractitionersList from "./pages/PractitionersList";

// Guards
import PrivateRoute from "./routes/PrivateRoute";
import RoleBasedRoute from "./routes/RoleBasedRoute";

export default function App() {
    return (
      <>
        <CartProvider> 
            <Navbar />
            <Routes>
                {/* PUBLIC */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginRegister />} />
                <Route path="/auth/role" element={<RoleSelect />} />

                {/* COMMON PRACTITIONERS */}
                <Route path="/practitioners-list" element={<PrivateRoute><PractitionersList /></PrivateRoute>} />
                <Route path="/practitioner/practitioners-list" element={<PrivateRoute><RoleBasedRoute role="practitioner"><PractitionersList /></RoleBasedRoute></PrivateRoute>} />

                {/* PATIENT ROUTES */}
                <Route path="/patient/dashboard" element={<PrivateRoute><RoleBasedRoute role="patient"><PatientDashboard /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/patient/profile" element={<PrivateRoute><RoleBasedRoute role="patient"><PatientProfileSetup /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/patient/sessions" element={<PrivateRoute><RoleBasedRoute role="patient"><SessionHistory /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/patient/orders" element={<PrivateRoute><RoleBasedRoute role="patient"><Orders /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/patient/recommendations" element={<PrivateRoute><RoleBasedRoute role="patient"><AIRecommendations /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/patient/practitioner/:id" element={<PrivateRoute><RoleBasedRoute role="patient"><PractitionerDetail /></RoleBasedRoute></PrivateRoute>} />

                {/* PRACTITIONER ROUTES */}
                <Route path="/practitioner/dashboard" element={<PrivateRoute><RoleBasedRoute role="practitioner"><PractitionerDashboard /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/practitioner/profile" element={<PrivateRoute><RoleBasedRoute role="practitioner"><PractitionerProfileSetup /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/practitioner/requests" element={<PrivateRoute><RoleBasedRoute role="practitioner"><PractitionerRequests /></RoleBasedRoute></PrivateRoute>} />
                <Route path="/practitioner/sessions" element={<PrivateRoute><RoleBasedRoute role="practitioner"><PractitionerSessionHistory /></RoleBasedRoute></PrivateRoute>} />
                {/* ADMIN ROUTES */}
                <Route path="/admin" element={<AdminLogin />} /> 
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/products" element={<AdminProducts />} />  
                    
                {/* STORE / PRODUCT */}
                <Route path="/store" element={<Store />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/forum" element={<Forum />}/>
                 
                {/* 404 */}
                <Route path="*" element={<NotFound />} />
          </Routes>
          </CartProvider>
        </>
    );
}
