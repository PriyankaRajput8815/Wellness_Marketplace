import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  if (!name) return null;

  return (
    <div className="fixed top-4 right-4">
      <button
        onClick={() => navigate("/profile")}
        className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold"
      >
        {name.charAt(0).toUpperCase()}
      </button>
    </div>
  );
}
