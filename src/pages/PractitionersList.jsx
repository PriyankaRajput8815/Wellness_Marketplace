import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PractitionersList() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const [practitioners, setPractitioners] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!role) return;

    fetch("http://localhost:3001/practitioners-list")
      .then((res) => res.json())
      .then((data) => setPractitioners(data))
      .catch((err) => console.error(err));
  }, [role]);

  if (!role) return null;

  const filteredPractitioners = practitioners.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="bg-white border rounded-xl p-6 mb-6 text-center">
          <h1 className="text-2xl font-bold mb-1">
            {role === "practitioner"
              ? "Other Practitioners"
              : "Choose Your Practitioner"}
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            Browse available practitioners
          </p>

          {/* SEARCH */}
          <div className="flex justify-center mb-4">
            <input
              type="text"
              placeholder="Search by name or specialization..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/2 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* PRACTITIONER LIST */}
        {filteredPractitioners.length === 0 ? (
          <p className="text-gray-400 text-center">
            No practitioners found
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPractitioners.map((p) => (
              <div
                key={p.id}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col relative"
              >
                {/* AVATAR */}
                <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mb-4 overflow-hidden">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    p.name?.charAt(0).toUpperCase()
                  )}
                </div>

                {/* SPECIALIZATION BADGE */}
                <span className="absolute top-4 right-4 bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                  {p.specialization}
                </span>

                <h3 className="font-semibold text-lg mt-2">{p.name}</h3>
                <p className="text-sm text-gray-400 mb-1">
                  {p.experience} • ₹{p.fee}
                </p>

                {/* RATING */}
                <div className="flex items-center gap-1 text-yellow-500 my-2">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm text-gray-600">
                    {p.rating} ({p.reviews})
                  </span>
                </div>

                {role === "patient" && (
                  <button
                    onClick={() =>
                      navigate(`/patient/practitioner/${p.id}`)
                    }
                    className="mt-auto w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                  >
                    View Profile
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

