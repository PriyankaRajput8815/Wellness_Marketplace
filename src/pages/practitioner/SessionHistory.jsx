import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function SessionHistory() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);

  const sessionsKey = user ? `sessions_${user.email}` : "sessions";

  useEffect(() => {
    if (!user?.email) return;
    const allSessions = JSON.parse(localStorage.getItem(sessionsKey)) || [];
    setSessions(allSessions);
  }, [user, sessionsKey]);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Session History</h2>

        {sessions.length === 0 && (
          <p className="text-gray-500">No sessions yet</p>
        )}

        <div className="space-y-4">
          {sessions.map(s => (
            <div key={s.id} className="bg-white p-5 rounded-xl shadow">
              <h3 className="font-semibold">Patient: {s.patientName}</h3>
              <p className="text-sm text-gray-600">Problem: {s.problem}</p>
              <p className="text-xs text-gray-400">{s.specialization} • {s.date} • {s.time}</p>
              <p className="text-xs font-medium">Status: {s.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
