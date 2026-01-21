import React, { useState, useEffect } from "react";

export default function Profile() {
  const role = localStorage.getItem("role");
  const stored =
    role === "patient"
      ? localStorage.getItem("patient/ProfileSetup")
      : localStorage.getItem("practitioner/ProfileSetup");

  const [profile, setProfile] = useState(stored ? JSON.parse(stored) : {});

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem(
      role === "patient" ? "patient/ProfileSetup" : "practitioner/ProfileSetup",
      JSON.stringify(profile)
    );
    alert("Profile Updated");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl w-full max-w-md space-y-4">
        <h2 className="text-xl font-bold text-center">My Profile</h2>

        {Object.keys(profile).map((key) => (
          <input
            key={key}
            name={key}
            value={profile[key]}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        ))}

        <button
          onClick={handleSave}
          className="w-full bg-purple-600 text-white p-2 rounded"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
