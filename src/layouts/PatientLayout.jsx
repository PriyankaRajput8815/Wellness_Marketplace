import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";

export default function PatientLayout({ children }) {
  const items = [
    { title: "Dashboard", path: "/patient/dashboard" },
    { title: "Profile", path: "/patient/profile" },
    { title: "Appointments", path: "/patient/appointments" },
  ];

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6 flex gap-6">
        <Sidebar items={items} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
