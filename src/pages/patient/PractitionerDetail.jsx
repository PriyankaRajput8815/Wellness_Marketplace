// src/pages/practitioner/PractitionerDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Star } from "lucide-react";

export default function PractitionerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch logged-in user (must match dashboard logic)
  const user = JSON.parse(localStorage.getItem("authUser")); // dashboard ke 'user'
  const patientProfile = JSON.parse(
    localStorage.getItem(`patient_profile_${user?.email}`)
  ) || { name: "Guest", email: user?.email };

  const rescheduleData = location.state;

  const [practitioner, setPractitioner] = useState(null);
  const [slots, setSlots] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [problem, setProblem] = useState("");
  const [success, setSuccess] = useState(false);

  // Fetch practitioner, slots, and appointments
  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => {
        const list = data["practitioners-list"] || [];
        setPractitioner(list.find((p) => String(p.id) === String(id)) || null);

        const allSlots = data.slots || [];
        setSlots(allSlots.filter((s) => String(s.practitionerId) === String(id)));

        setAppointments(JSON.parse(localStorage.getItem("appointments")) || []);
      })
      .catch(console.error);
  }, [id]);

  // Pre-fill reschedule data
  useEffect(() => {
    if (rescheduleData?.reschedule) {
      setSelectedDate(rescheduleData.oldDate || "");
      setSelectedSlot(rescheduleData.oldTime || "");
    }
  }, [rescheduleData]);

  const handleBooking = () => {
    if (!selectedDate || !selectedSlot || !problem.trim()) {
      alert("Please select date, time and describe your problem");
      return;
    }

    // Fetch all existing appointments
    let allAppointments = JSON.parse(localStorage.getItem("appointments")) || appointments;

    // Remove old appointment if rescheduling
    if (rescheduleData?.reschedule) {
      allAppointments = allAppointments.filter((a) => a.id !== rescheduleData.appointmentId);
    }

    const newAppointment = {
      id: Date.now().toString(),
      practitionerId: String(practitioner.id),
      practitionerName: practitioner.name,
      specialization: practitioner.specialization,
      patientName: patientProfile.name,  // matches dashboard
      patientEmail: patientProfile.email,
      problem,
      date: selectedDate,
      time: selectedSlot,
      status: rescheduleData?.reschedule ? "Rescheduled" : "Pending",
    };

    const updatedAppointments = [...allAppointments, newAppointment];
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));
    setAppointments(updatedAppointments);
    setSuccess(true);
  };

  const renderStars = (rating = 0) => {
    const r = Math.round(rating);
    return (
      <div className="flex items-center gap-1 mt-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={16}
            className={i <= r ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
          />
        ))}
        <span className="text-sm text-gray-600 ml-2">
          {rating} ({practitioner?.reviews || 0})
        </span>
      </div>
    );
  };

  if (success && practitioner) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md">
          <div className="w-28 h-28 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-100 animate-bounce">
            <span className="text-7xl text-green-600">✓</span>
          </div>

          <img
            src={practitioner.image}
            alt={practitioner.name}
            className="w-28 h-28 rounded-full mx-auto mb-4 ring-4 ring-green-200"
          />

          <h2 className="text-3xl font-bold text-green-700 mb-3">
            {rescheduleData?.reschedule ? "Appointment Rescheduled!" : "Booking Successful!"}
          </h2>

          <div className="bg-green-100 p-4 rounded-xl text-left">
            <p><b>Doctor:</b> {practitioner.name}</p>
            <p><b>Date:</b> {selectedDate}</p>
            <p><b>Time:</b> {selectedSlot}</p>
            <p className="font-semibold text-green-700">
              Status: {rescheduleData?.reschedule ? "Rescheduled" : "Pending"}
            </p>
          </div>

          <button
            onClick={() => navigate("/patient/dashboard")}
            className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!practitioner) return null;

  const bookedSlots = appointments
    .filter(
      (a) =>
        String(a.practitionerId) === String(practitioner.id) &&
        a.date === selectedDate
    )
    .map((a) => a.time);

  const displaySlots = slots.map((s) => ({
    ...s,
    isBooked: selectedDate ? bookedSlots.includes(s.time) : false,
  }));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-lg">
        <div className="flex gap-4 items-center mb-6">
          <img
            src={practitioner.image}
            alt={practitioner.name}
            className="w-28 h-28 rounded-full ring-2 ring-blue-400"
          />
          <div>
            <h2 className="text-3xl font-bold">{practitioner.name}</h2>
            <p className="text-gray-600">{practitioner.specialization}</p>
            {renderStars(practitioner.rating)}
            <p className="mt-2 text-gray-700">Experience: {practitioner.experience}</p>
            <p className="text-green-600 font-semibold">₹ {practitioner.fee} / session</p>
          </div>
        </div>

        <label className="font-semibold">Select Date</label>
        <input
          type="date"
          value={selectedDate || ""}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => {
            setSelectedDate(e.target.value);
            setSelectedSlot("");
          }}
          className="w-full border p-3 rounded-lg mt-2"
        />

        <div className="mt-6">
          <label className="font-semibold">Time Slots</label>
          <div className="grid grid-cols-3 gap-3 mt-3">
            {displaySlots.map((s) => (
              <button
                key={s.id}
                disabled={s.isBooked}
                onClick={() => setSelectedSlot(s.time)}
                className={`py-3 rounded-lg border font-semibold ${
                  selectedSlot === s.time
                    ? "bg-blue-600 text-white"
                    : s.isBooked
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-gray-100 hover:bg-blue-100"
                }`}
              >
                {s.time}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <label className="font-semibold">Describe your problem</label>
          <textarea
            value={problem || ""}
            onChange={(e) => setProblem(e.target.value)}
            rows={3}
            className="w-full border rounded-xl p-3 mt-2"
            placeholder="Eg. stress, back pain, anxiety..."
          />
        </div>

        <button
          onClick={handleBooking}
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          {rescheduleData?.reschedule ? "Confirm Reschedule" : "Confirm & Book"}
        </button>
      </div>
    </div>
  );
}
