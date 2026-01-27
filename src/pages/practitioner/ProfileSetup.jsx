import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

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

export default function PractitionerProfileSetup() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileRef = useRef();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    experience: "",
    fee: "",
    specialization: "",
    bio: "",
    photo: "",
  });

  // 🔐 LOAD PROFILE (EMAIL BASED)
  useEffect(() => {
    if (!user?.email) return;

    const saved = localStorage.getItem(
      `practitioner_profile_${user.email}`
    );

    if (saved) {
      setProfile(JSON.parse(saved));
    } else {
      setProfile({
        name: "",
        email: user.email,
        phone: "",
        address: "",
        experience: "",
        fee: "",
        specialization: "",
        bio: "",
        photo: "",
      });
    }
  }, [user]);

  // INPUT CHANGE
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // PHOTO UPLOAD
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () =>
      setProfile({ ...profile, photo: reader.result });
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setProfile({ ...profile, photo: "" });
  };

  // 💾 SAVE PROFILE
  const handleSave = () => {
    localStorage.setItem(
      `practitioner_profile_${user.email}`,
      JSON.stringify(profile)
    );
    navigate("/practitioner/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-10">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold text-center mb-6">
          Practitioner Profile
        </h2>

        {/* PHOTO */}
        <div className="flex flex-col items-center mb-6">
          <div
            onClick={() => fileRef.current.click()}
            className="w-24 h-24 rounded-full bg-green-600 text-white flex items-center justify-center text-3xl font-bold cursor-pointer overflow-hidden"
          >
            {profile.photo ? (
              <img
                src={profile.photo}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              profile.name?.charAt(0)?.toUpperCase() || "P"
            )}
          </div>

          {profile.photo && (
            <button
              onClick={removePhoto}
              className="text-sm text-red-600 mt-2"
            >
              Remove Photo
            </button>
          )}

          <input
            type="file"
            ref={fileRef}
            className="hidden"
            accept="image/*"
            onChange={handlePhotoChange}
          />
        </div>

        {/* FORM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={profile.name}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={profile.email}
            disabled
            className="border p-3 rounded bg-gray-100"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={profile.phone}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="text"
            name="address"
            placeholder="Clinic / Address"
            value={profile.address}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="number"
            name="experience"
            placeholder="Experience (years)"
            value={profile.experience}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <input
            type="number"
            name="fee"
            placeholder="Consultation Fee (₹)"
            value={profile.fee}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <select
            name="specialization"
            value={profile.specialization}
            onChange={handleChange}
            className="border p-3 rounded md:col-span-2"
          >
            <option value="">Select Specialization</option>
            {specializationOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <textarea
            name="bio"
            placeholder="Short Bio / About You"
            value={profile.bio}
            onChange={handleChange}
            rows="4"
            className="border p-3 rounded md:col-span-2"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-green-600 text-white py-3 rounded mt-6 font-semibold hover:bg-green-700"
        >
          Save & Continue
        </button>
      </div>
    </div>
  );
}
