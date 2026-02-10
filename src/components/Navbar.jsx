import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import {
  FaBoxOpen,
  FaUserMd,
  FaShoppingCart,
  FaBell,
  FaShieldAlt,
} from "react-icons/fa";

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
  const [profile, setProfile] = useState(null);

  /*LOAD PROFILE FROM LOCALSTORAGE (ROLE + EMAIL BASED) */
  useEffect(() => {
    if (!user?.email || !role) {
      setProfile(null);
      return;
    }

    const key =
      role === "patient"
        ? `patient_profile_${user.email}`
        : role === "practitioner"
        ? `practitioner_profile_${user.email}`
        : null;

    if (!key) return;

    const savedProfile = localStorage.getItem(key);
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    } else {
      setProfile(null);
    }
  }, [user, role]);

  /* ADMIN NAVBAR */
  if (role === "admin") {
    return (
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-gray-900 to-green-500 text-white px-8 py-4 flex justify-between items-center shadow-xl"
      >
        <div
          onClick={() => navigate("/admin/dashboard")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <FaShieldAlt className="text-blue-400 text-2xl" />
          <span className="text-xl font-bold tracking-wide">
            Admin Panel
          </span>
        </div>
        <div className="hidden md:flex gap-8 items-center text-sm font-medium">
          <NavItem to="/admin/dashboard" label="Dashboard" />
          <NavItem to="/admin/products" label="Products" icon={<FaBoxOpen />} />
          <NavItem
            to="/admin/practitioners"
            label="Practitioners"
            icon={<FaUserMd />}
          />
          <NavItem
            to="/admin/orders"
            label="Orders"
            icon={<FaShoppingCart />}
          />
        </div>
        <div className="flex items-center gap-5">
          <FaBell className="text-lg cursor-pointer" />
          <div className="h-9 w-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center font-bold">
            A
          </div>
          <button
            onClick={logout}
            className="bg-red-600 px-4 py-2 rounded-xl hover:bg-red-700 transition shadow"
          >
            Logout
          </button>
        </div>
      </motion.nav>
    );
  }

  /* PATIENT / PRACTITIONER NAVBAR */
  return (
    <nav className="bg-gradient-to-br from-blue-400 to-green-600 px-6 py-4 flex justify-between items-center shadow">
      {/* LOGO */}
      <div
        className="text-xl font-bold text-black cursor-pointer"
        onClick={() => navigate("/")}
      >
        Wellness Marketplace🍂
      </div>

      {/* LINKS */}
      <div className="hidden md:flex gap-6">
        <Link to="/" className="text-white hover:text-black">
          Home
        </Link>

        <Link
          to={
            role === "patient"
              ? "/patient/dashboard"
              : "/practitioner/dashboard"
          }
          className="text-white hover:text-black"
        >
          Dashboard
        </Link>

        <Link to="/practitioners-list" className="text-white hover:text-black">
          Practitioners
        </Link>

        {role === "patient" && (
          <Link to="/store" className="text-white hover:text-black">
            Store
          </Link>
        )}

        <Link to="/forum" className="text-white hover:text-black">
          Forum
        </Link>
      </div>

      {/* AUTH SECTION */}
      {!user ? (
        <Link
          to="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login / Register
        </Link>
      ) : (
        <div className="relative">
          {/* PROFILE AVATAR */}
          <button
            onClick={() => setOpen(!open)}
            className="w-10 h-10 rounded-full overflow-hidden bg-blue-600 text-white flex items-center justify-center font-bold">
            {profile?.photo ? (
              <img
                src={profile.photo}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              profile?.name?.charAt(0)?.toUpperCase() || "U"
            )}
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg overflow-hidden z-50">
              <div className="px-4 py-2 border-b text-sm font-semibold text-gray-700">
                {profile?.name || "My Profile"}
              </div>

              <button
                onClick={() =>
                  navigate(
                    role === "patient"
                      ? "/patient/profile"
                      : "/practitioner/profile"
                  )
                }
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Edit Profile
              </button>

              <button
                onClick={logout}
                className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

