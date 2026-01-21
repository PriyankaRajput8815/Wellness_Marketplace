import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function PatientProfileSetup() {
  const navigate = useNavigate();
  const fileRef = useRef();

  const user = JSON.parse(localStorage.getItem("user"));
  const savedProfile = JSON.parse(localStorage.getItem("patientProfile"));

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    Email: "",
    address: "",
    city: "",
    state: "",
    bio: "",
    photo: null,
  });

  useEffect(() => {
    if (savedProfile) {
      setProfile(savedProfile);
    } else if (user?.name) {
      setProfile((p) => ({ ...p, name: user.name }));
    }
  }, []);
 
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setProfile((p) => ({ ...p, photo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setProfile((p) => ({ ...p, photo: null }));
  };

  const handleSave = () => {
    // VALIDATION
    if (!profile.name.trim()) {
      alert("Name is required");
      return;
    }
    if (!profile.age || profile.age <= 0) {
      alert("Enter valid age");
      return;
    }
    if (!profile.phone || profile.phone.length < 10) {
      alert("Enter valid phone number");
      return;
    }
    if (!profile.bio || profile.bio.length < 10) {
      alert("Bio must be at least 10 characters");
      return;
    }

    localStorage.setItem("patientProfile", JSON.stringify(profile));

    const existingUser = JSON.parse(localStorage.getItem("user"));

    const updatedUser = {
      ...existingUser,
      name: profile.name,
      photo: profile.photo,
    };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    
    window.dispatchEvent(new Event("storage"));
    navigate("/patient/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-white p-8 rounded-4xl shadow-lg">

        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Patient Profile
        </h2>

        <div className="flex flex-col items-center mb-6">
          <div
            onClick={() => fileRef.current.click()}
            className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold cursor-pointer overflow-hidden"
          >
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
            <button
              onClick={removePhoto}
              className="mt-2 text-sm text-red-600"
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

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            value={profile.name}
            onChange={(e) =>
              setProfile({ ...profile, name: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Age"
            value={profile.age}
            onChange={(e) =>
              setProfile({ ...profile, age: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          />

          <select
            value={profile.gender}
            onChange={(e) =>
              setProfile({ ...profile, gender: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            type="tel"
            placeholder="Phone Number"
            value={profile.phone}
            onChange={(e) =>
              setProfile({ ...profile, phone: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Short Bio (about you)"
            value={profile.bio}
            onChange={(e) =>
              setProfile({ ...profile, bio: e.target.value })
            }
            rows="3"
            className="w-full p-3 border rounded-lg resize-none"
          />

          <input
            type="text"
            placeholder="City"
            value={profile.city}
            onChange={(e) =>
              setProfile({ ...profile, city: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="text"
            placeholder="State"
            value={profile.state}
            onChange={(e) =>
              setProfile({ ...profile, state: e.target.value })
            }
            className="w-full p-3 border rounded-lg"
          />
        </div>

        <button
          onClick={handleSave}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition" >Save & Continue
        </button>
      </div>
    </div>
  );
}

