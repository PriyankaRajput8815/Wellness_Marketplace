import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function PractitionerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [totalEarnings, setTotalEarnings] = useState(0);

  // Email-specific storage keys
  const appointmentsKey = user ? `appointments_${user.email}` : "appointments";
  const sessionsKey = user ? `sessions_${user.email}` : "sessions";

  // Load profile
  useEffect(() => {
    if (!user?.email) return;
    const saved = localStorage.getItem(`practitioner_profile_${user.email}`);
    if (!saved) {
      navigate("/practitioner/profile");
      return;
    }
    setProfile(JSON.parse(saved));
  }, [user, navigate]);

  // Load dashboard data
  useEffect(() => {
    if (!profile?.email) return;

    const loadData = () => {
      const allAppointments = JSON.parse(localStorage.getItem(appointmentsKey)) || [];
      setAppointments(allAppointments.filter(a => a.status !== "Completed"));

      const allSessions = JSON.parse(localStorage.getItem(sessionsKey)) || [];
      setSessions(allSessions);
      setTotalEarnings(allSessions.length * 500);
    };

    window.addEventListener("storage", loadData);
    loadData();
    return () => window.removeEventListener("storage", loadData);
  }, [profile, appointmentsKey, sessionsKey]);

  // Mark appointment as completed
  const markCompleted = (appointment) => {
    // Update appointments
    const allAppointments = JSON.parse(localStorage.getItem(appointmentsKey)) || [];
    const updatedAppointments = allAppointments.map(a =>
      a.id === appointment.id ? { ...a, status: "Completed" } : a
    );
    localStorage.setItem(appointmentsKey, JSON.stringify(updatedAppointments));

    // Add to session history
    const allSessions = JSON.parse(localStorage.getItem(sessionsKey)) || [];
    const newSession = { ...appointment, status: "Completed" };
    localStorage.setItem(sessionsKey, JSON.stringify([...allSessions, newSession]));

    window.dispatchEvent(new Event("storage"));
  };

  if (!profile) return null;

  const specializationColors = {
    "Physiotherapy": "bg-blue-500",
    "Mental Wellness": "bg-purple-500",
    "Ayurveda": "bg-green-500",
    "Acupuncture": "bg-yellow-500",
    "Chiropractic Care": "bg-pink-500",
    "Child Therapy": "bg-indigo-500",
    "Sports Injury": "bg-red-500",
    "Rehabilitation": "bg-teal-500",
    "Other": "bg-gray-500",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-7xl mx-auto space-y-8">
      <div className="bg-gradient-to-br from-blue-500 to-green-300 rounded-2xl border border-green-200 p-6 flex justify-between items-center shadow-md hover:shadow-lg transition-all duration-300">
  {/* Left */}
  <div className="flex items-center gap-4">
    <div className="w-14 h-14 rounded-full bg-green-700 text-white flex items-center justify-center text-lg font-semibold shadow">
      {profile.name?.charAt(0)}
    </div>
    <div>
      <h2 className="text-xl font-semibold text-gray-800">Dr. {profile.name}</h2>
      <p className="text-sm text-gray-600">Practitioner Dashboard</p>
      <p className="text-xs text-green-700 mt-1 italic">
        Welcome back! Have a productive day.
      </p>
    </div>
  </div>

  {/* Right */}
  <div className="flex flex-col items-end gap-1">
    <span className="px-3 py-1 text-xs font-medium bg-green-200 text-green-800 rounded-full">
      ● Active
    </span>
  </div>
</div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ActionCard title="Patient Requests" description="View incoming requests" gradient="from-blue-500 to-blue-600" onClick={() => navigate("/practitioner/requests")} />
          <ActionCard title="Session History" description="View completed sessions" gradient="from-emerald-500 to-emerald-600" onClick={() => navigate("/practitioner/sessions")} />
          <ActionCard title="Total Earnings" description={`₹ ${totalEarnings}`} gradient="from-purple-500 to-purple-600" />
        </div>

        {/* Weekly Sessions Chart */}
        <div className="bg-white rounded-2xl border p-6 shadow-md">
          <h3 className="font-semibold mb-4">Weekly Sessions</h3>
          <WeeklySessionsChart sessions={sessions} />
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl border p-6 shadow-md">
          <h3 className="font-semibold mb-4">Upcoming Appointments</h3>
          {appointments.length === 0 ? (
            <p className="text-gray-400 text-center py-6">No upcoming appointments</p>
          ) : (
            appointments.map((a) => (
              <div
                key={a.id}
                className="flex justify-between items-center border-l-4 p-4 mb-3 rounded-xl hover:shadow-md transition"
                style={{ borderColor: specializationColors[a.specialization] || "#6B7280" }}
              >
                <div>
                  <p className="font-medium text-gray-800">{a.patientName}</p>
                  <p className={`text-sm ${specializationColors[a.specialization] || "text-gray-500"} font-semibold`}>{a.specialization}</p>
                  <p className="text-xs text-gray-400">{a.date} • {a.time}</p>
                </div>
                {a.status !== "Completed" && (
                  <button
                    onClick={() => markCompleted(a)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// --- Action Card ---
const ActionCard = ({ title, description, gradient, onClick }) => (
  <div onClick={onClick} className={`cursor-pointer bg-gradient-to-r ${gradient} text-white rounded-2xl p-6 hover:scale-[1.03] transition shadow-md`}>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm opacity-90 mt-2">{description}</p>
  </div>
);

// --- Weekly Sessions Chart ---
const WeeklySessionsChart = ({ sessions }) => {
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = new Date();
  const data = weekDays.map((day, index) => {
    const dayDate = new Date();
    dayDate.setDate(today.getDate() - today.getDay() + index + 1);
    const count = sessions.filter((s) => new Date(s.date).toDateString() === dayDate.toDateString()).length;
    return { day, sessions: count };
  });

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="day" tick={{ fill: "#4B5563", fontSize: 12 }} />
        <YAxis allowDecimals={false} tick={{ fill: "#4B5563", fontSize: 12 }} />
        <Tooltip />
        <Bar dataKey="sessions" fill="url(#colorSessions)" radius={[6, 6, 0, 0]} barSize={24}>
          <defs>
            <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#16A34A" stopOpacity={0.6} />
            </linearGradient>
          </defs>
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
