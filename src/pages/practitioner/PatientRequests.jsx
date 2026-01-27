import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function PatientRequests() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  const appointmentsKey = user ? `appointments_${user.email}` : "appointments";

  // Load requests (10 pre-filled)
  useEffect(() => {
    if (!user?.email) return;

    const saved = localStorage.getItem(`patientRequests_${user.email}`);
    if (!saved) {
      const dummyRequests = [
        { id: 1, patientName: "Amit Sharma", problem: "Back pain", specialization: "Physiotherapy", date: "25 Jan 2026", time: "10:00 AM", status: "Pending" },
        { id: 2, patientName: "Neha Verma", problem: "Stress & Anxiety", specialization: "Mental Wellness", date: "25 Jan 2026", time: "11:00 AM", status: "Pending" },
        { id: 3, patientName: "Rohit Singh", problem: "Knee injury", specialization: "Sports Injury", date: "26 Jan 2026", time: "09:00 AM", status: "Pending" },
        { id: 4, patientName: "Pooja Jain", problem: "Lower back pain", specialization: "Physiotherapy", date: "26 Jan 2026", time: "12:00 PM", status: "Pending" },
        { id: 5, patientName: "Sahil Mehra", problem: "Yoga consultation", specialization: "Ayurveda", date: "27 Jan 2026", time: "10:30 AM", status: "Pending" },
        { id: 6, patientName: "Rina Das", problem: "Child therapy", specialization: "Child Therapy", date: "27 Jan 2026", time: "11:30 AM", status: "Pending" },
        { id: 7, patientName: "Vikram Rao", problem: "Rehabilitation", specialization: "Rehabilitation", date: "28 Jan 2026", time: "09:30 AM", status: "Pending" },
        { id: 8, patientName: "Anjali Patil", problem: "Mental stress", specialization: "Mental Wellness", date: "28 Jan 2026", time: "10:00 AM", status: "Pending" },
        { id: 9, patientName: "Karan Gupta", problem: "Acupuncture session", specialization: "Acupuncture", date: "29 Jan 2026", time: "11:00 AM", status: "Pending" },
        { id: 10, patientName: "Maya Iyer", problem: "Chiropractic care", specialization: "Chiropractic Care", date: "29 Jan 2026", time: "12:00 PM", status: "Pending" },
      ];
      localStorage.setItem(`patientRequests_${user.email}`, JSON.stringify(dummyRequests));
      setRequests(dummyRequests);
    } else {
      setRequests(JSON.parse(saved));
    }
  }, [user]);

  const updateStatus = (id, status) => {
    const updated = requests.map(r => r.id === id ? { ...r, status } : r);
    setRequests(updated);
    localStorage.setItem(`patientRequests_${user.email}`, JSON.stringify(updated));

    if (status === "Accepted") {
      const appointments = JSON.parse(localStorage.getItem(appointmentsKey)) || [];
      const acceptedReq = updated.find(r => r.id === id);
      appointments.push({ ...acceptedReq, practitionerEmail: user.email });
      localStorage.setItem(appointmentsKey, JSON.stringify(appointments));
      window.dispatchEvent(new Event("storage"));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Patient Requests</h2>

        {requests.length === 0 && (
          <p className="text-gray-500">No requests yet</p>
        )}

        <div className="space-y-4">
          {requests.map((r) => (
            <div key={r.id} className="bg-white p-5 rounded-xl shadow flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{r.patientName}</h3>
                <p className="text-sm text-gray-600">{r.problem}</p>
                <p className="text-xs text-gray-400">{r.specialization} • {r.date} • {r.time}</p>
                <p className="text-xs mt-1 font-medium">Status: {r.status}</p>
              </div>
              {r.status === "Pending" && (
                <div className="flex gap-2">
                  <button onClick={() => updateStatus(r.id, "Accepted")} className="bg-green-600 text-white px-3 py-1 rounded">Accept</button>
                  <button onClick={() => updateStatus(r.id, "Rejected")} className="bg-red-600 text-white px-3 py-1 rounded">Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
