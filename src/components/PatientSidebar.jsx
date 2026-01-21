import React from "react";
import { useNavigate } from "react-router-dom";

export default function PatientSidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-white h-screen shadow-lg p-6">
      <h2 className="text-xl font-bold text-blue-700 mb-8">
        Patient Panel
      </h2>

      <ul className="space-y-4 text-gray-700">
        <li
          className="cursor-pointer hover:text-blue-600"
          onClick={() => navigate("/patient/dashboard")}>
          🏠 Dashboard
        </li>

        <li
          className="cursor-pointer hover:text-blue-600"
          onClick={() => navigate("/patient/profile")}>
          👤 My Profile
        </li>

        <li
          className="cursor-pointer hover:text-blue-600"
          onClick={() => navigate("/practitioners-list")}>
          💆 Book Therapy
        </li>

        <li
          className="cursor-pointer hover:text-blue-600"
          onClick={() => navigate("/store")}>
          🛒 Store
        </li>

        <li
          className="cursor-pointer hover:text-blue-600"
          onClick={() => navigate("/")}>
          🌐 Home
        </li>
      </ul>
    </div>
  );
}
