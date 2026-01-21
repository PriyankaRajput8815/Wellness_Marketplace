import React, { useEffect, useState } from "react";

export default function PractitionerSessionHistory() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
  let allSessions =
    JSON.parse(localStorage.getItem("sessions"));

  if (!allSessions || allSessions.length === 0) {
    allSessions = [
      {
        id: 1,
        patientName: "Amit Sharma",
        practitionerName: "Dr. Rahul Sharma",
        problem: "Lower back pain",
        date: "10 Aug 2025",
        status: "Completed",
      },
      {
        id: 2,
        patientName: "Neha Verma",
        practitionerName: "Dr. Neha Verma",
        problem: "Mental stress",
        date: "05 Aug 2025",
        status: "Completed",
      },
    ];

    localStorage.setItem(
      "sessions",
      JSON.stringify(allSessions)
    );
  }

  const patient = JSON.parse(
    localStorage.getItem("patientProfile")
  );

  const mySessions = allSessions.filter(
    (s) => s.patientName === patient?.name
  );

  setSessions(mySessions);
}, []);
useEffect(() => {
  const data =
    JSON.parse(localStorage.getItem("sessions")) || [];

  setSessions(data);
}, []);


  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">
          Session History
        </h2>

        {sessions.length === 0 && (
          <p className="text-gray-500">No sessions yet</p>
        )}

        <div className="space-y-4">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="bg-white p-5 rounded-xl shadow"
            >
              <h3 className="font-semibold">
                Patient: {s.patientName}
              </h3>
              <p className="text-sm text-gray-600">
                Problem: {s.problem}
              </p>
              <p className="text-xs text-gray-500">
                Date: {s.date}
              </p>
              <p className="text-xs font-medium">
                Status: {s.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
