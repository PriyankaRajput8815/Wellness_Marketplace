import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
 
export default function RoleSelect() {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const selectRole = (role) => {
    login(user, role);

    if (role === "patient") navigate("/patient/profile");
    else navigate("/practitioner/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center space-y-6">
        <h2 className="text-2xl font-bold">Select Your Role</h2>

        <button
          onClick={() => selectRole("patient")}
          className="w-full bg-green-600 text-white py-3 rounded"
        >
          I am a Patient
        </button>

        <button
          onClick={() => selectRole("practitioner")}
          className="w-full bg-blue-600 text-white py-3 rounded"
        >
          I am a Practitioner
        </button>
      </div>
    </div>
  );
}


