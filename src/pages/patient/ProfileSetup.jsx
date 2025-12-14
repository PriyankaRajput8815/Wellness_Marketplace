import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PatientProfileSetup() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    problem: "",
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
    localStorage.setItem("patientProfile", JSON.stringify(profile));
    navigate("/patient/dashboard");
  };

  return (
    <div className="profile-setup-container">
      <h2>Patient Profile Setup</h2>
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
          Problem:
          <input type="text" name="problem" value={profile.problem} onChange={handleChange} />
        </label>
        <label>
          Profile Photo:
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
        </label>
        <button type="submit">Save and Continue</button>
      </form>
    </div>
  );
}
