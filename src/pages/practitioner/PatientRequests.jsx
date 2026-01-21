import React, { useEffect, useState } from "react";

export default function PractitionerRequests() {
  const [requests, setRequests] = useState([]);

   useEffect(() => {
  const existing =
    JSON.parse(localStorage.getItem("patientRequests"));

  if (!existing || existing.length === 0) {
    const dummyRequests = [
      {
        id: 1,
        patientName: "Amit Sharma",
        problem: "Back pain for 2 months",
        status: "Pending",
      },
      {
        id: 2,
        patientName: "Neha Verma",
        problem: "Stress & anxiety",
        status: "Pending",
      },
    ];

    localStorage.setItem(
      "patientRequests",
      JSON.stringify(dummyRequests)
    );
    setRequests(dummyRequests);
  } else {
    setRequests(existing);
  }
}, []);


 const updateStatus = (id, status) => {
  const updated = requests.map((r) =>
    r.id === id ? { ...r, status } : r
  );

  setRequests(updated);
  localStorage.setItem("patientRequests", JSON.stringify(updated));

  if (status === "Accepted") {
    const sessions =
      JSON.parse(localStorage.getItem("sessions")) || [];

    const newSession = {
      id: Date.now(),
      patientName: updated.find(r => r.id === id).patientName,
      problem: updated.find(r => r.id === id).problem,
      practitionerName: "You",
      date: new Date().toLocaleDateString(),
      status: "Completed",
    };

    localStorage.setItem(
      "sessions",
      JSON.stringify([...sessions, newSession])
    );
  }
};

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">
          Patient Requests
        </h2>

        {requests.length === 0 && (
          <p className="text-gray-500">No requests yet</p>
        )}

        <div className="space-y-4">
          {requests.map((r) => (
            <div
              key={r.id}
              className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">{r.patientName}</h3>
                <p className="text-sm text-gray-600">{r.problem}</p>
                <p className="text-xs mt-1">
                  Status:{" "}
                  <span className="font-medium">{r.status}</span>
                </p>
              </div>

              {r.status === "Pending" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => updateStatus(r.id, "Accepted")}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(r.id, "Rejected")}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
