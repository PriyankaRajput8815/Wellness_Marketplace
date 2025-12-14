import React from "react";
import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    const name = prompt("Enter your name"); // User ka name input
    if (!name) return alert("Name is required");
    localStorage.setItem("role", role);
    localStorage.setItem("name", name);
    navigate(role === "patient" ? "/patient/profile" : "/practitioner/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h2 className="text-2xl font-bold mb-6">Select Your Role</h2>
        <div className="flex gap-6 justify-center">
          <button
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            onClick={() => handleRoleSelect("patient")}
          >
            Patient
          </button>
          <button
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            onClick={() => handleRoleSelect("practitioner")}
          >
            Practitioner
          </button>
        </div>
      </div>
    </div>
  );
}


