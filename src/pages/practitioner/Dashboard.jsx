import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PractitionerDashboard() {
  const navigate = useNavigate();
  const storedProfile = localStorage.getItem("practitionerProfile");
  const profile = storedProfile ? JSON.parse(storedProfile) : null;

  const [requestsCount, setRequestsCount] = useState(0);
  const [sessions, setSessions] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [totalEarnings, setTotalEarnings] = useState(0);

  useEffect(() => {
    if (!profile) {
      navigate("/practitioner/profile");
      return;
    }

    // Initialize dummy data 
    const storedRequests = JSON.parse(localStorage.getItem("patientRequests")) || [];
    const storedSessions = JSON.parse(localStorage.getItem("sessions")) || [];
    let storedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];

    // Add dummy upcoming appointments once
    const upcoming = storedAppointments.filter(
      (a) => a.practitionerId === profile.id && a.status !== "Completed"
    );
    if (upcoming.length === 0) {
      const dummyAppointments = [
        {
          id: "a1",
          practitionerId: profile.id,
          practitionerName: `Dr. ${profile.name}`,
          patientName: "Amit Sharma",
          specialization: "Physiotherapy",
          date: "2026-02-01",
          time: "10:00 AM",
          status: "Pending",
        },
        {
          id: "a2",
          practitionerId: profile.id,
          practitionerName: `Dr. ${profile.name}`,
          patientName: "Neha Verma",
          specialization: "Mental Wellness",
          date: "2026-02-05",
          time: "11:00 AM",
          status: "Pending",
        },
      ];
      storedAppointments = [...storedAppointments, ...dummyAppointments];
      localStorage.setItem("appointments", JSON.stringify(storedAppointments));
    }
 
    const completedSessions = storedSessions.filter(s => s.practitionerId === profile.id);
    const earnings = completedSessions.length * 500;

    // Set states
    setRequestsCount(storedRequests.filter((r) => r.status === "Pending").length);
    setSessions(completedSessions);
    setAppointments(
      storedAppointments.filter((a) => a.practitionerId === profile.id && a.status !== "Completed")
    );
    setTotalEarnings(earnings);

  }, [navigate, profile?.id]);

  const markCompleted = (appointment) => {
    const storedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
    const updatedAppointments = storedAppointments.map((a) =>
      a.id === appointment.id ? { ...a, status: "Completed" } : a
    );
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));

    const storedSessions = JSON.parse(localStorage.getItem("sessions")) || [];
    if (!storedSessions.find((s) => s.id === appointment.id)) {
      const newSession = {
        id: appointment.id,
        practitionerId: appointment.practitionerId,
        practitionerName: appointment.practitionerName,
        patientName: appointment.patientName,
        specialization: appointment.specialization,
        date: appointment.date,
        time: appointment.time,
      };
      localStorage.setItem("sessions", JSON.stringify([...storedSessions, newSession]));
      setSessions(prev => [...prev, newSession]);
      setTotalEarnings(prev => prev + 500); // Add earning per completed session
    }

    setAppointments(prev => prev.filter((a) => a.id !== appointment.id));
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* HEADER */}
        <div className="bg-white rounded-2xl border p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-semibold overflow-hidden">
              {profile.photo ? (
                <img src={profile.photo} alt="profile" className="w-full h-full object-cover" />
              ) : (
                profile.name?.charAt(0)
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800"> Dr. {profile.name}</h2>
              <p className="text-sm text-gray-500"> Practitioner Dashboard</p>
            </div>
          </div>

          <span className="text-sm px-3 py-1 rounded-full bg-green-100 text-green-700">
            Active
          </span>
        </div>

        {/* STATS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* SPECIALIZATIONS */}
          <div className="bg-white rounded-2xl border p-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Specializations</h3>
            <ul className="list-disc ml-5 text-sm text-gray-600">
              {profile.specializations?.length ? profile.specializations.map(s => <li key={s}>{s}</li>) : <li>Not added yet</li>}
            </ul>
          </div>

          {/* PENDING REQUESTS */}
          <div className="bg-white rounded-2xl border p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Pending Requests</h3>
              <p className="text-4xl font-bold text-blue-700">{requestsCount}</p>
              <p className="text-xs text-gray-500 mt-1">Patient appointment requests</p>
            </div>
            <button onClick={() => navigate("/practitioner/requests")} className="mt-6 border border-blue-600 text-blue-600 py-2 rounded-lg text-sm hover:bg-blue-50 transition">View Requests</button>
          </div>

          {/* COMPLETED SESSIONS */}
          <div className="bg-white rounded-2xl border p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Completed Sessions</h3>
              <p className="text-4xl font-bold text-green-700">{sessions.length}</p>
              <p className="text-xs text-gray-500 mt-1">Sessions completed successfully</p>
            </div>
            <button onClick={() => navigate("/practitioner/sessions")} className="mt-6 border border-green-600 text-green-600 py-2 rounded-lg text-sm hover:bg-green-50 transition">View History</button>
          </div>

          {/* TOTAL EARNINGS */}
          <div className="bg-white rounded-2xl border p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Total Earnings</h3>
              <p className="text-4xl font-bold text-yellow-600">₹ {totalEarnings}</p>
              <p className="text-xs text-gray-500 mt-1">From completed sessions</p>
            </div>
          </div>
        </div>

        {/* UPCOMING APPOINTMENTS */}
        <div className="bg-white rounded-2xl border p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Upcoming Appointments</h3>
          {appointments.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No upcoming appointments</p>
          ) : (
            <div className="space-y-4">
              {appointments.map(a => (
                <div key={a.id} className="flex justify-between items-center bg-slate-50 border p-4 rounded-xl hover:shadow transition">
                  <div>
                    <p className="font-medium text-gray-800">{a.patientName}</p>
                    <p className="text-sm text-gray-500">{a.specialization || "General"}</p>
                    <p className="text-xs text-gray-400">{a.date} • {a.time}</p>
                  </div>
                  <button onClick={() => markCompleted(a)} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition">Mark Completed</button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

