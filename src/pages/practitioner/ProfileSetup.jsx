import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const specializationOptions = [
  "Physiotherapy",
  "Mental Wellness",
  "Ayurveda",
  "Acupuncture",
  "Chiropractic Care",
  "Child Therapy",
  "Sports Injury",
  "Rehabilitation",
  "Other",
];

const degreeOptions = [
  "BPT (Bachelor of Physiotherapy)",
  "MPT (Master of Physiotherapy)",
  "MBBS",
  "BSc Nursing",
  "MSc Psychology",
  "Diploma in Ayurveda",
  "Certificate in Yoga",
  "Other",
];

export default function PractitionerProfileSetup() {
  const navigate = useNavigate();
  const fileRef = useRef();
  const docRef = useRef();

  const user = JSON.parse(localStorage.getItem("user"));
  const savedProfile = JSON.parse(localStorage.getItem("practitionerProfile"));

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    fees: "",
    bio: "",
    degree: "",
    customDegree: "",
    address: "",
    specializations: [],
    customSpecialization: "",
    photo: null,
    document: null,
    documentName: "",
  });

  useEffect(() => {
    if (savedProfile) {
      setProfile(savedProfile);
    } else if (user) {
      setProfile((p) => ({
        ...p,
        name: user.name || "",
        email: user.email || "",
      }));
    }
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProfile((p) => ({ ...p, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const removePhoto = () => setProfile((p) => ({ ...p, photo: null }));

  const handleDocumentUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfile((p) => ({
      ...p,
      document: file,
      documentName: file.name,
    }));
  };

  const toggleSpecialization = (s) => {
    if (s === "Other") {
      if (!profile.specializations.includes("Other")) {
        setProfile((p) => ({
          ...p,
          specializations: [...p.specializations, "Other"],
          customSpecialization: "",
        }));
      } else {
        setProfile((p) => ({
          ...p,
          specializations: p.specializations.filter((x) => x !== "Other"),
          customSpecialization: "",
        }));
      }
    } else {
      setProfile((p) => ({
        ...p,
        specializations: p.specializations.includes(s)
          ? p.specializations.filter((x) => x !== s)
          : [...p.specializations.filter(x => x !== "Other"), s],
      }));
    }
  };

  const handleSave = () => {
    // Save custom values if "Other" selected
    const finalProfile = {
      ...profile,
      degree:
        profile.degree === "Other" ? profile.customDegree : profile.degree,
      specializations: profile.specializations.includes("Other")
        ? [...profile.specializations.filter((x) => x !== "Other"), profile.customSpecialization]
        : profile.specializations,
    };

    localStorage.setItem("practitionerProfile", JSON.stringify(finalProfile));
    localStorage.setItem(
      "user",
      JSON.stringify({
        ...user,
        name: finalProfile.name,
        photo: finalProfile.photo,
      })
    );

    window.dispatchEvent(new Event("storage"));
    navigate("/practitioner/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Practitioner Profile
        </h2>

         {/* PROFILE PHOTO */}
        <div className="flex flex-col items-center mb-6">
          <div
            onClick={() => fileRef.current.click()}
            className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold cursor-pointer overflow-hidden">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              profile.name?.charAt(0)?.toUpperCase() || "U"
            )}
          </div>

          {profile.photo && (
            <button onClick={removePhoto} className="mt-2 text-sm text-red-600">
              Remove Photo
            </button>
          )}

          <input
            ref={fileRef}
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handlePhotoChange}
          />
        </div>

        {/* BASIC INFO */}
        <div className="space-y-4">
          <input
            placeholder="Full Name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />

          <input
            placeholder="Email"
            value={profile.email}
            disabled
            className="w-full p-3 border rounded-lg bg-gray-100"
          />

          <input
            placeholder="Phone"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />

          <input
            placeholder="Experience (years)"
            type="number"
            value={profile.experience}
            onChange={(e) =>
              setProfile({ ...profile, experience: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          />

          <input
            placeholder="Consultation Fees (₹)"
            type="number"
            value={profile.fees}
            onChange={(e) => setProfile({ ...profile, fees: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Address"
            rows="2"
            value={profile.address}
            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Bio / About You"
            rows="4"
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            className="w-full p-3 border rounded-lg"
          />
        </div>

        {/* DEGREE */}
        <h3 className="mt-6 mb-2 font-semibold">Degree / Qualification</h3>
        <select
          value={profile.degree}
          onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
          className="w-full p-3 border rounded-lg mb-2"
        >
          <option value="">Select Degree</option>
          {degreeOptions.map((deg) => (
            <option key={deg} value={deg}>{deg}</option>
          ))}
        </select>

        {profile.degree === "Other" && (
          <input
            placeholder="Enter your Degree"
            value={profile.customDegree}
            onChange={(e) =>
              setProfile({ ...profile, customDegree: e.target.value })
            }
            className="w-full p-3 border rounded-lg mb-4"
          />
        )}

        {/* SPECIALIZATIONS */}
        <h3 className="mt-2 mb-2 font-semibold">Specializations</h3>
        <div className="flex flex-wrap gap-2 mb-2">
          {specializationOptions.map((s) => (
            <button
              key={s}
              onClick={() => toggleSpecialization(s)}
              className={`px-3 py-1 rounded-full text-sm border ${
                profile.specializations.includes(s)
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {profile.specializations.includes("Other") && (
          <input
            placeholder="Enter your Specialization"
            value={profile.customSpecialization}
            onChange={(e) =>
              setProfile({ ...profile, customSpecialization: e.target.value })
            }
            className="w-full p-3 border rounded-lg mb-4"
          />
        )}

        <button
          onClick={handleSave}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}





