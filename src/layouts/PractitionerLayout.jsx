import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";

export default function PractitionerLayout({ children }) {
  const items = [
    { title: "Dashboard", path: "/practitioner/dashboard" },
    { title: "Profile", path: "/practitioner/profile" },
    { title: "Requests", path: "/practitioner/requests" },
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
