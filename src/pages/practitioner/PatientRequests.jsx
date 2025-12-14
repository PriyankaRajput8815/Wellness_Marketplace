import React from "react";
import PractitionerLayout from "../../layouts/PractitionerLayout";

export default function PatientRequests(){
  return (
    <PractitionerLayout>
      <div className="card max-w-2xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Patient Requests</h2>
        <p>No requests yet.</p>
      </div>
    </PractitionerLayout>
  );
}
