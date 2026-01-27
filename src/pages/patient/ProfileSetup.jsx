// src/pages/patient/PatientProfileSetup.jsx
import React, { useEffect, useState, useRef } from "react"; 
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function PatientProfileSetup() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileRef = useRef();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    photo: "",
  });

  // 🔐 LOAD PROFILE (EMAIL BASED)
  useEffect(() => {
    if (!user?.email) return;

    const saved = localStorage.getItem(`patient_profile_${user.email}`);

    if (saved) {
      setProfile(JSON.parse(saved));
    } else {
      setProfile({ ...profile, email: user.email });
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
      `patient_profile_${user.email}`,
      JSON.stringify(profile)
    );
    navigate("/patient/dashboard");
  };
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-10 px-4">
      <div className="bg-white w-full max-w-xl rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Patient Profile</h2>

        {/* PROFILE PHOTO */}
        <div className="flex flex-col items-center mb-6">
          <div
            onClick={() => fileRef.current.click()}
            className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold cursor-pointer overflow-hidden"
          >
            {profile.photo ? <img src={profile.photo} alt="profile" className="w-full h-full object-cover" /> : profile.name?.charAt(0)?.toUpperCase() || "P"}
          </div>
          {profile.photo && (
            <button onClick={removePhoto} className="text-sm text-red-600 mt-2">Remove Photo</button>
          )}
          <input type="file" ref={fileRef} className="hidden" accept="image/*" onChange={handlePhotoChange} />
        </div>

        {/* FORM */}
        <div className="space-y-4">
          <input type="text" name="name" placeholder="Full Name" value={profile.name} onChange={handleChange} className="w-full border p-3 rounded" />
          <input type="email" name="email" value={profile.email} disabled className="w-full border p-3 rounded bg-gray-100 cursor-not-allowed" />
          <input type="number" name="age" placeholder="Age" value={profile.age} onChange={handleChange} className="w-full border p-3 rounded" />
          <select name="gender" value={profile.gender} onChange={handleChange} className="w-full border p-3 rounded">
            <option value="">Select Gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
          <input type="text" name="phone" placeholder="Phone Number" value={profile.phone} onChange={handleChange} className="w-full border p-3 rounded" />
          <textarea name="address" placeholder="Address" value={profile.address} onChange={handleChange} rows="3" className="w-full border p-3 rounded" />
        </div>

        <button onClick={handleSave} className="w-full bg-blue-600 text-white py-3 rounded mt-6 font-semibold hover:bg-blue-700">
          Save & Continue
        </button>
      </div>
    </div>
  );
}
