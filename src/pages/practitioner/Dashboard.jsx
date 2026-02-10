import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function PractitionerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [totalEarnings, setTotalEarnings] = useState(0);

  const appointmentsKey = `appointments_${user?.email}`;
  const sessionsKey = `sessions_${user?.email}`;

  // 🔹 Load profile
  useEffect(() => {
    if (!user?.email) return;

    const saved = localStorage.getItem(`practitioner_profile_${user.email}`);
    if (!saved) {
      navigate("/practitioner/profile");
      return;
    }
    setProfile(JSON.parse(saved));
  }, [user, navigate]);

  // 🔹 Load dashboard data
  useEffect(() => {
    if (!profile?.email) return;

    const allAppointments =
      JSON.parse(localStorage.getItem(appointmentsKey)) || [];
    setAppointments(allAppointments.filter(a => a.status !== "Completed"));

    const allSessions =
      JSON.parse(localStorage.getItem(sessionsKey)) || [];
    setSessions(allSessions);
    setTotalEarnings(allSessions.length * 500);
  }, [profile]);

  // 🔹 Mark appointment as completed
  const markCompleted = (appointment) => {
    const allAppointments =
      JSON.parse(localStorage.getItem(appointmentsKey)) || [];

    const updatedAppointments = allAppointments.map(a =>
      a.id === appointment.id ? { ...a, status: "Completed" } : a
    );
    localStorage.setItem(appointmentsKey, JSON.stringify(updatedAppointments));

    const allSessions =
      JSON.parse(localStorage.getItem(sessionsKey)) || [];

    const newSession = {
      ...appointment,
      status: "Completed",
      completedAt: new Date().toISOString(),
    };

    const updatedSessions = [...allSessions, newSession];
    localStorage.setItem(sessionsKey, JSON.stringify(updatedSessions));

    setAppointments(updatedAppointments.filter(a => a.status !== "Completed"));
    setSessions(updatedSessions);
    setTotalEarnings(updatedSessions.length * 500);
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* HEADER */}
        <div className="bg-gradient-to-br from-blue-500 to-green-300 rounded-2xl border border-green-200 p-6 flex justify-between items-center shadow-md hover:shadow-lg transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center text-lg font-semibold">
              {profile.name?.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-semibold">Dr. {profile.name}</h2>
              <p className="text-sm text-gray-600">{profile.experience} years experience</p>
              {profile.specialization && (
                <p className="text-sm text-gray-600">Specialization: {profile.specialization}</p>
              )}
              {profile.fee && (
                <p className="text-sm text-gray-600">Consultation Fee: ₹{profile.fee}</p>
              )}
              <p className="text-xs text-green-700 mt-1 italic">
                Welcome back, have a productive day
              </p>
            </div>
          </div>
          <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
            ● Active
          </span>
        </div>

        {/* ACTION CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ActionCard
            title="Patient Requests"
            description="View incoming requests"
            gradient="from-blue-500 to-blue-600"
            onClick={() => navigate("/practitioner/requests")}
          />
          <ActionCard
            title="Session History"
            description="Completed sessions"
            gradient="from-emerald-500 to-emerald-600"
            onClick={() => navigate("/practitioner/sessions")}
          />
          <ActionCard
            title="Total Earnings"
            description={`₹ ${totalEarnings}`}
            gradient="from-purple-500 to-purple-600"
          />
        </div>

        {/* UPCOMING APPOINTMENTS */}
        <div className="bg-white rounded-2xl border p-6 shadow">
          <h3 className="font-semibold mb-4">Upcoming Appointments</h3>

          {appointments.length === 0 ? (
            <p className="text-gray-400 text-center py-6">
              No upcoming appointments
            </p>
          ) : (
            appointments.map(a => (
              <div
                key={a.id}
                className="flex justify-between items-center border p-4 mb-3 rounded-xl"
              >
                <div>
                  <p className="font-medium">{a.patientName}</p>
                  <p className="text-sm text-gray-600">{a.specialization}</p>
                  <p className="text-xs text-gray-400">{a.date} • {a.time}</p>
                </div>

                <button
                  onClick={() => markCompleted(a)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg"
                >
                  Mark Completed
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ACTION CARD */
const ActionCard = ({ title, description, gradient, onClick }) => (
  <div
    onClick={onClick}
    className={`cursor-pointer bg-gradient-to-r ${gradient} text-white rounded-2xl p-6 hover:scale-[1.03] transition shadow-md`}
  >
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm opacity-90 mt-2">{description}</p>
  </div>
);
