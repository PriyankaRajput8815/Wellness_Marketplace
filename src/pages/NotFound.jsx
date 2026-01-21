import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PractitionerDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("practitionerProfile"));
    if (!data) {
      navigate("/practitioner/profile");
    } else {
      setProfile(data);
    }
  }, [navigate]);

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="bg-white p-6 rounded-2xl shadow mb-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold overflow-hidden">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              profile.name?.charAt(0).toUpperCase()
            )}
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Welcome, Dr. {profile.name}
            </h2>
            <p className="text-sm text-gray-500">
              Practitioner Dashboard
            </p>
          </div>
        </div>

        {/* DASHBOARD CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700 mb-2">
              Your Specializations
            </h3>
            <ul className="text-sm text-gray-600 list-disc ml-5">
              {profile.specializations?.length > 0 ? (
                profile.specializations.map((s) => (
                  <li key={s}>{s}</li>
                ))
              ) : (
                <li>No specialization added</li>
              )}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700 mb-2">
              Experience
            </h3>
            <p className="text-2xl font-bold text-blue-600">
              {profile.experience || 0}+ Years
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-gray-700 mb-2">
              Patient Requests
            </h3>
            <p className="text-sm text-gray-500">
              View & manage incoming patient requests
            </p>

            <button
              onClick={() => navigate("/practitioner/requests")}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              View Requests
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
