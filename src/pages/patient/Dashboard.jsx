import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅ IMPORTANT
import PatientSidebar from "../../components/PatientSidebar";
import { FaHeartbeat, FaCalendarCheck, FaHistory } from "react-icons/fa";

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { user, role } = useAuth(); // ✅ FIX: user & role defined

  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    // 🔐 Auth check
    if (!user || role !== "patient") {
      navigate("/login");
      return;
    }

    // 📦 Load patient profile
    const savedProfile = JSON.parse(
      localStorage.getItem(`patient_profile_${user.email}`)
    );

    if (!savedProfile) {
      navigate("/patient/profile");
      return;
    }

    setPatient(savedProfile);

    // 📅 Load appointments
    const stored = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(
      stored.filter((a) => a.patientName === savedProfile.name)
    );
  }, [user, role, navigate]);

  const cancelAppointment = (id) => {
    if (!window.confirm("Cancel appointment?")) return;

    const stored = JSON.parse(localStorage.getItem("appointments")) || [];
    const updated = stored.filter((a) => a.id !== id);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const upcoming = appointments.filter((a) =>
    ["Pending", "Rescheduled"].includes(a.status)
  );
  const past = appointments.filter((a) => a.status === "Completed");

  if (!patient) return null;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <PatientSidebar />

      <div className="flex-1 p-8 space-y-8 border-l border-gray-200">
        {/* WELCOME */}
        <div className="relative bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl p-10 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <FaHeartbeat className="text-5xl animate-bounce" />
            <div>
              <h1 className="text-3xl font-bold">
                Welcome, {patient.name}
              </h1>
              <p className="text-white/90 text-sm">
                Your wellness journey starts here 🌸
              </p>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b pb-8">
          <ActionCard
            icon={<FaCalendarCheck />}
            title="Book Therapy"
            color="from-blue-500 to-blue-700"
            onClick={() => navigate("/practitioners-list")}
          />
          <ActionCard
            icon={<FaHeartbeat />}
            title="Health Store"
            color="from-green-500 to-green-700"
            onClick={() => navigate("/store")}
          />
          <ActionCard
            icon={<FaHistory />}
            title="My Orders"
            color="from-purple-500 to-purple-700"
            onClick={() => navigate("/patient/orders")}
          />
        </div>

        {/* UPCOMING */}
        <GlassCard title="Upcoming Appointments" icon="📅">
          {upcoming.length === 0 ? (
            <Empty text="No upcoming appointments" />
          ) : (
            upcoming.map((a) => (
              <AppointmentCard
                key={a.id}
                a={a}
                onCancel={() => cancelAppointment(a.id)}
                onReschedule={() =>
                  navigate(`/patient/practitioner/${a.practitionerId}`, {
                    state: { reschedule: true, appointmentId: a.id },
                  })
                }
              />
            ))
          )}
        </GlassCard>

        {/* HISTORY */}
        <GlassCard title="Session History" icon="🕒">
          {past.length === 0 ? (
            <Empty text="No past sessions" />
          ) : (
            past.map((a) => (
              <div
                key={a.id}
                className="p-4 rounded-xl bg-green-50 border border-green-200"
              >
                <p className="font-semibold text-green-700">
                  {a.specialization}
                </p>
                <p className="text-sm">{a.practitionerName}</p>
                <p className="text-xs text-gray-500">
                  {a.date} • {a.time}
                </p>
              </div>
            ))
          )}
        </GlassCard>
      </div>
    </div>
  );
}

/* ---------------- REUSABLE COMPONENTS ---------------- */

const ActionCard = ({ icon, title, color, onClick }) => (
  <button
    onClick={onClick}
    className={`h-24 rounded-2xl bg-gradient-to-r ${color} text-white shadow-lg flex items-center justify-center gap-3`}
  >
    <span className="text-2xl">{icon}</span>
    {title}
  </button>
);

const GlassCard = ({ title, icon, children }) => (
  <div className="bg-white border p-6 rounded-3xl shadow-xl">
    <h3 className="text-lg font-semibold mb-4 border-b pb-2">
      {icon} {title}
    </h3>
    <div className="space-y-4">{children}</div>
  </div>
);

const AppointmentCard = ({ a, onCancel, onReschedule }) => (
  <div className="flex justify-between p-4 rounded-2xl bg-blue-50 border hover:shadow-md transition">
    <div>
      <p className="font-semibold text-gray-800">{a.specialization}</p>
      <p className="text-sm text-gray-600">{a.practitionerName}</p>
      <p className="text-xs text-gray-500">
        {a.date} • {a.time}
      </p>
      <span className="text-xs text-gray-400">{a.status}</span>
    </div>
    <div className="flex gap-2">
      <button
        onClick={onReschedule}
        className="px-5 py-2 bg-yellow-400 text-white font-semibold rounded-3xl hover:bg-yellow-500 transition shadow"
      >
        Reschedule
      </button>
      <button
        onClick={onCancel}
        className="px-5 py-2 bg-red-500 text-white font-semibold rounded-3xl hover:bg-red-600 transition shadow"
      >
        Cancel
      </button>
    </div>
  </div>
);

const Empty = ({ text }) => (
  <p className="text-gray-400 text-center py-6">{text}</p>
);
