import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PractitionerProfileSetup() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    specialization: "",
    otherSpecialization: "",
    photo: null,
  });

  useEffect(() => {
    const name = localStorage.getItem("name") || "";
    setProfile((prev) => ({ ...prev, name }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setProfile((prev) => ({ ...prev, photo: file }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("practitionerProfile", JSON.stringify(profile));
    navigate("/practitioner/dashboard");
  };

  return (
    <div className="profile-setup-container">
      <h2>Practitioner Profile Setup</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name="name" value={profile.name} readOnly />
        </label>
        <label>
          Age:
          <input type="number" name="age" value={profile.age} onChange={handleChange} />
        </label>
        <label>
          Gender:
          <select name="gender" value={profile.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label>
          Phone:
          <input type="text" name="phone" value={profile.phone} onChange={handleChange} />
        </label>
        <label>
          Address:
          <input type="text" name="address" value={profile.address} onChange={handleChange} />
        </label>
        <label>
          Specialization:
          <select
            name="specialization"
            value={profile.specialization}
            onChange={handleChange}
          >
            <option value="">Select Specialization</option>
            <option value="Physiotherapy">Physiotherapy</option>
            <option value="Acupuncture">Acupuncture</option>
            <option value="Ayurveda">Ayurveda</option>
            <option value="Chiropractic Care">Chiropractic Care</option>
            <option value="Yoga Therapy">Yoga Therapy</option>
            <option value="Other">Other</option>
          </select>
        </label>
        {profile.specialization === "Other" && (
          <label>
            Enter Your Specialization:
            <input
              type="text"
              name="otherSpecialization"
              value={profile.otherSpecialization}
              onChange={handleChange}
            />
          </label>
        )}
        <label>
          Profile Photo:
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
        </label>
        <button type="submit">Save and Continue</button>
      </form>
    </div>
  );
}

