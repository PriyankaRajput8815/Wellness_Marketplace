import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBell } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const user = JSON.parse(localStorage.getItem("user"));
  const [openProfile, setOpenProfile] = useState(false);
  const [openNotif, setOpenNotif] = useState(false);
  const [profile, setProfile] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    if (role === "patient") setProfile(JSON.parse(localStorage.getItem("patientProfile")));
    else if (role === "practitioner") setProfile(JSON.parse(localStorage.getItem("practitionerProfile")));

    const savedNotif = JSON.parse(localStorage.getItem("notifications"));
    if (savedNotif) setNotifications(savedNotif);
    else {
      const dummy = [
        { id: 1, text: "New practitioner added", read: false },
        { id: 2, text: "Appointment confirmed", read: false },
      ];
      localStorage.setItem("notifications", JSON.stringify(dummy));
      setNotifications(dummy);
    }
  }, [role]);

  const markNotifRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    localStorage.setItem("notifications", JSON.stringify(updated));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const goProfile = () => {
    if (role === "patient") navigate("/patient/profile");
    else navigate("/practitioner/profile");
  };

  const goDashboard = () => {
    if (role === "patient") navigate("/patient/dashboard");
    else navigate("/practitioner/dashboard");
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar flex items-center justify-between px-6 py-3 bg-white shadow-md">
      <div
        className="navbar-logo text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}> Wellness Marketplace✨
      </div>

      <ul className="navbar-links flex gap-6">
        {[
          { name: "Home", path: "/" },
          { name: "Dashboard", path: role === "patient" ? "/patient/dashboard" : role === "practitioner" ? "/practitioner/dashboard" : "/login" },
          { name: "Practitioners", path: "/practitioners-list" },
          { name: "Store", path: "/store" },
          { name: "Forum", path: "/forum" },
          { name: "AI Recommendations", path: user && role === "patient" ? "/patient/recommendations" : "/login" }
        ].map((link) => (
          <li key={link.name} className="relative group">
            <Link
              to={link.path}
              className="text-gray-800 font-medium">
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="navbar-actions flex items-center gap-4">
        {!user ? (
          <Link
            className="login-btn bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-300 transition"
            to="/login">Login / Register
          </Link>
        ) : (
          <>            
            <div className="notif-wrapper relative">
              <FaBell
                className="notif-icon text-yellow-300 cursor-pointer"
                onClick={() => {
                  setOpenNotif(!openNotif);
                  markNotifRead();
                }}
              />
              {unreadCount > 0 && (
                <span className="notif-badge absolute -top-2 -right-2 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  {unreadCount}
                </span>
              )}
              {openNotif && (
                <div className="notif-dropdown absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg p-2 z-50">
                  {notifications.length === 0 ? (
                    <p className="text-sm text-gray-500">No notifications</p>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className="notif-item text-sm p-1 hover:bg-gray-100 rounded">
                        {n.text}
                      </div>
                    ))
                  )}
                </div>
              )}
              </div>
              
            <div className="profile-wrapper relative">
              <div
                className="profile-avatar w-10 h-10 rounded-fullflex items-center justify-center cursor-pointer"
                onClick={() => setOpenProfile(!openProfile)} >
                {profile?.photo ? (
                  <img src={profile.photo} alt="avatar" className="w-full h-full rounded-full" />
                ) : (
                  profile?.name?.charAt(0).toUpperCase() || "U"
                )}
              </div>

              {openProfile && (
                <div className="profile-dropdown absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg p-2 z-50">
                  <button onClick={goProfile} className="w-full text-left p-2 hover:bg-gray-100 rounded">My Profile</button>
                  <button onClick={goDashboard} className="w-full text-left p-2 hover:bg-gray-100 rounded">Dashboard</button>
                  <button onClick={logout} className="w-full text-left p-2 text-red-600 hover:bg-gray-100 rounded">Logout</button>
                </div>
                )
                }
            </div>
          </>
        )
        }
      </div>
    </nav>
  );
}

