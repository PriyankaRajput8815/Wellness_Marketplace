import React from "react";

export default function PractitionerDashboard() {
  const profile = JSON.parse(localStorage.getItem("practitionerProfile"));

  if (!profile) {
    return <p className="p-6">Profile not set yet</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Practitioner Dashboard</h1>

      <div className="bg-white p-6 rounded shadow space-y-2">
        <p><b>Name:</b> {profile.name}</p>
        <p><b>Specialization:</b> {profile.specialization}</p>
        <p><b>Experience:</b> {profile.experience} years</p>
        <p><b>Phone:</b> {profile.phone}</p>
        <p><b>Address:</b> {profile.clinicAddress}</p>
        <p><b>Bio:</b> {profile.bio}</p>
      </div>
    </div>
  );
}


