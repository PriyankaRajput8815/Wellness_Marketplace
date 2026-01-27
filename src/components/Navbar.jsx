import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { FaBoxOpen, FaUserMd, FaShoppingCart, FaBell, FaShieldAlt } from "react-icons/fa";

/* ---------- REUSABLE NAV ITEM ---------- */

const NavItem = ({ to, label, icon }) => (
  <Link
    to={to}
    className="flex items-center gap-2 hover:text-blue-400 transition"
  >
    {icon && <span className="opacity-80">{icon}</span>}
    {label}
  </Link>
);

export default function Navbar() {
  const navigate = useNavigate();
  const { user, role, logout } = useAuth();
  const [open, setOpen] = useState(false);

  // Sync with localStorage for multi-tab and instant updates
  useEffect(() => {
    const syncUser = () => {
      // triggers a re-render whenever storage changes
      // this is enough because useAuth uses localStorage
    };
    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  // Admin Navbar
  if (role === "admin") {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-gray-900 to-green-500 text-white px-8 py-4 flex justify-between items-center shadow-xl"
    >
      {/* LEFT : LOGO */}
      <div
        onClick={() => navigate("/admin/dashboard")}
        className="flex items-center gap-3 cursor-pointer"
      >
        <FaShieldAlt className="text-blue-400 text-2xl" />
        <span className="text-xl font-bold tracking-wide">
          Admin Panel
        </span>
      </div>

      {/* CENTER : LINKS */}
      <div className="hidden md:flex gap-8 items-center text-sm font-medium">
        <NavItem to="/admin/dashboard" label="Dashboard" />
        <NavItem to="/admin/products" label="Products" icon={<FaBoxOpen />} />
        <NavItem to="/admin/practitioners" label="Practitioners" icon={<FaUserMd />} />
        <NavItem to="/admin/orders" label="Orders" icon={<FaShoppingCart />} />
      </div>

      {/* RIGHT : ACTIONS */}
      <div className="flex items-center gap-5">
        {/* Notification */}
        <motion.div
          whileHover={{ scale: 1.15 }}
          className="relative cursor-pointer"
        >
          <FaBell className="text-lg" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </motion.div>

        {/* Avatar */}
        <div className="h-9 w-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center font-bold">
          A
        </div>

        {/* Logout */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={logout}
          className="bg-red-600 px-4 py-2 rounded-xl hover:bg-red-700 transition shadow"
        >
          Logout
        </motion.button>
      </div>
    </motion.nav>
  );
}

  // Patient / Practitioner Navbar
  return (
    <nav className="bg-gradient-to-br from-blue-400 to-green-600 px-6 py-4 flex justify-between items-center shadow">
      <div className="text-xl font-bold text-black cursor-pointer" onClick={() => navigate("/")}>
        Wellness Marketplace🍂
      </div>

      <div className="hidden md:flex gap-6">
        <Link to="/" className="text-white hover:text-black">Home</Link>
        <Link to={role === "patient" ? "/patient/dashboard" : role === "practitioner" ? "/practitioner/dashboard" : "/login"} className="text-white hover:text-black">Dashboard</Link>
        <Link to="/practitioners-list" className="text-white hover:text-black">Practitioners</Link>
        {role === "patient" && <Link to="/store" className="text-white hover:text-black">Store</Link>}
        <Link to="/forum" className="text-white hover:text-black">Forum</Link>
        {role === "patient" && <Link to="/patient/recommendations" className="text-white hover:text-black">AI Recommendations</Link>}
      </div>

      {!user ? (
        <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Login / Register
        </Link>
      ) : (
        <div className="relative">
          <button onClick={() => setOpen(!open)} className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg overflow-hidden">
              <button
                onClick={() => navigate(role === "patient" ? "/patient/profile" : "/practitioner/profile")}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                My Profile
              </button>
              <button onClick={logout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
