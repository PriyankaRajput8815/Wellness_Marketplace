import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (mode === "register") {
      const exists = users.find((u) => u.email === form.email);
      if (exists) {
        setError("Account already exists. Please login.");
        setMode("login");
        return;
      }

      const newUser = {
        name: form.name,
        email: form.email,
        password: form.password,
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      // 🔥 Default login as patient → role select page
      login(newUser, "patient");
      navigate("/auth/role");
    } else {
      const user = users.find(
        (u) => u.email === form.email && u.password === form.password
      );

      if (!user) {
        setError("Invalid email or password");
        return;
      }

      login(user);
      navigate("/auth/role");
    }

    setForm({ name: "", email: "", password: "" });
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <h2 className="text-2xl font-bold text-center">
          Wellness Marketplace❄️
        </h2>

        {/* Toggle */}
        <div className="flex mt-6 mb-4 bg-gray-100 rounded-lg overflow-hidden">
          <button
            onClick={() => setMode("login")}
            className={`w-1/2 py-2 ${
              mode === "login" ? "bg-blue-600 text-white" : ""
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("register")}
            className={`w-1/2 py-2 ${
              mode === "register" ? "bg-blue-600 text-white" : ""
            }`}
          >
            Register
          </button>
        </div>

        {error && <p className="text-red-600 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border rounded-lg"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg"
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {/* ✅ ADMIN LOGIN (SEPARATE FLOW) */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/admin")}
            className="w-full bg-black text-white py-3 rounded-lg"
          >
            Admin Login
          </button>
        </div>

      </div>
    </div>
  );
}
