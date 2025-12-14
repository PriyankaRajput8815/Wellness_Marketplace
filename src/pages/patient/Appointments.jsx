import React from "react";
import PatientLayout from "../../layouts/PatientLayout";

export default function Appointments() {
  return (
    <PatientLayout>
      <div className="card max-w-2xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Appointments</h2>
        <p>No appointments yet — booking module will appear here.</p>
      </div>
    </PatientLayout>
  );
}
