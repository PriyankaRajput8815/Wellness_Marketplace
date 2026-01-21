import React, { useEffect, useState } from "react";

export default function SessionHistory() {
  const [sessions, setSessions] = useState([]);
  const patient = JSON.parse(localStorage.getItem("patientProfile"));

  useEffect(() => {
    const allSessions =
      JSON.parse(localStorage.getItem("sessions")) || [];

    const mySessions = allSessions.filter(
      (s) => s.patientName === patient?.name
    );

    setSessions(mySessions);
  }, [patient]);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6"> Session History </h2>

        {sessions.length === 0 && (
          <p className="text-gray-500">No sessions yet</p>
        )}

        <div className="space-y-4">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="bg-white p-5 rounded-xl shadow">
              <h3 className="font-semibold"> Practitioner: {s.practitionerName}</h3>
              <p className="text-sm text-gray-600"> Problem: {s.problem}</p>
              <p className="text-xs text-gray-500 mt-1"> Date: {s.date}</p>
              <p className="text-xs font-medium mt-1"> Status: {s.status} </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
