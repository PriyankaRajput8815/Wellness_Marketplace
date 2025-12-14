import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // patient/practitioner if logged in

  const handleProfileClick = () => {
    if (role === "patient") navigate("/patient/profile");
    else if (role === "practitioner") navigate("/practitioner/profile");
    else navigate("/login");
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")}>
        Wellness Marketplace
      </div>
      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="#therapies">Therapies</Link>
        </li>
        <li>
          <Link to="#products">Products</Link>
        </li>
      </ul>
      <div className="navbar-actions">
        {role ? (
          <>
            <button className="profile-btn" onClick={handleProfileClick}>
              {role === "patient" ? "Patient" : "Practitioner"}
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link className="login-btn" to="/login">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
