import React from "react";

export default function PatientDashboard() {
  const profile = JSON.parse(localStorage.getItem("patientProfile"));

  if (!profile) {
    return <p className="p-6">Profile not set yet</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Patient Dashboard</h1>

      <div className="bg-white p-6 rounded shadow space-y-2">
        <p><b>Name:</b> {profile.name}</p>
        <p><b>Age:</b> {profile.age}</p>
        <p><b>Gender:</b> {profile.gender}</p>
        <p><b>Phone:</b> {profile.phone}</p>
        <p><b>Address:</b> {profile.address}</p>
        <p><b>Problem:</b> {profile.problem}</p>
      </div>
    </div>
  );
}

