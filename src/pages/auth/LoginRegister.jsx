import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginRegister() {
  const navigate = useNavigate();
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

    /* ================= REGISTER ================= */
    if (mode === "register") {
      const exists = users.find((u) => u.email === form.email);
      if (exists) {
        setError("User already exists. Please login.");
        return;
      }

      const newUser = {
        name: form.name,
        email: form.email,
        password: form.password,
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("token", "dummy-jwt-token");
      localStorage.setItem("role", "patient");
      localStorage.setItem("isLoggedIn", "true");

      navigate("/auth/role");
    }

    /* ================= LOGIN ================= */
    else {
      const user = users.find(
        (u) => u.email === form.email && u.password === form.password
      );

      if (!user && !(form.email === "admin@gmail.com" && form.password === "admin123")) {
        setError("Invalid email or password");
        return;
      }

      // ✅ Admin login
      if (form.email === "admin@gmail.com" && form.password === "admin123") {
        localStorage.setItem("user", JSON.stringify({ name: "Admin", email: form.email }));
        localStorage.setItem("token", "dummy-jwt-token");
        localStorage.setItem("role", "admin");
        localStorage.setItem("isLoggedIn", "true");
        navigate("/admin/dashboard");
      } 
      // ✅ Patient/Practitioner login
      else {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", "dummy-jwt-token");
        localStorage.setItem("role", "patient");
        localStorage.setItem("isLoggedIn", "true");
        navigate("/auth/role");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-2">
          Wellness Marketplace
        </h2>

        <p className="text-center text-gray-500 mb-6">
          {mode === "login" ? "Login to continue" : "Create an account"}
        </p>

        {/* TOGGLE */}
        <div className="flex mb-6 border rounded-lg overflow-hidden">
          <button
            onClick={() => setMode("login")}
            className={`w-1/2 py-2 font-semibold ${
              mode === "login" ? "bg-blue-600 text-white" : "bg-gray-100"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setMode("register")}
            className={`w-1/2 py-2 font-semibold ${
              mode === "register" ? "bg-blue-600 text-white" : "bg-gray-100"
            }`}
          >
            Register
          </button>
        </div>

        {error && (
          <p className="text-red-600 text-sm mb-4 text-center">{error}</p>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        {/* INFO for Admin Login */}
        {mode === "login" && (
          <p className="text-center text-gray-400 mt-4 text-sm">
            For testing admin: <strong>admin@gmail.com / admin123</strong>
          </p>
        )}
      </div>
    </div>
  );
}
