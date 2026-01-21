import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserMd,
  FaHospital,
  FaShieldAlt,
  FaHeartbeat,
} from "react-icons/fa";

export default function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const role = localStorage.getItem("role");

    if (!role) {
      localStorage.setItem(
        "redirectAfterLogin",
        "/practitioners-list"
      );
      navigate("/login");
    } else {
      navigate("/practitioners-list");
    }
  };

  return (
    <div className="font-sans">
      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-r from-blue-200 to-green-200 min-h-[90vh] flex items-center px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
              Your Wellness,
              <span className="block text-blue-600">
                Our Medical Responsibility
              </span>
            </h1>

            <p className="mt-5 text-gray-600 text-lg max-w-lg">
              A trusted wellness marketplace connecting patients with certified
              healthcare and wellness professionals — safely, securely and
              efficiently.
            </p>

            <div className="mt-8 flex gap-4">
              <button
                onClick={handleGetStarted}
                className="px-8 py-3 rounded-full bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition"
              >
                Book Appointment
              </button>

              <button
                onClick={() => navigate("/about")}
                className="px-8 py-3 rounded-full border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
              alt="hospital"
              className="rounded-3xl shadow-2xl w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* ================= TRUST / FEATURES ================= */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Why Choose Our Platform?
          </h2>
          <p className="mt-3 text-gray-500">
            Designed with hospital-grade trust & patient safety in mind
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
            <Feature
              icon={<FaUserMd />}
              title="Certified Practitioners"
              text="Only verified and experienced wellness professionals"
            />
            <Feature
              icon={<FaHospital />}
              title="Hospital-Inspired System"
              text="Structured appointments & session history"
            />
            <Feature
              icon={<FaShieldAlt />}
              title="Secure & Private"
              text="Your data is safe with encrypted local storage"
            />
            <Feature
              icon={<FaHeartbeat />}
              title="Patient-First Care"
              text="Focused on comfort, continuity & healing"
            />
          </div>
        </div>
      </section>

      {/* ================= IMAGE STRIP ================= */}
      <section className="bg-gray-50 py-12 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <img
            className="rounded-2xl shadow-md"
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d"
            alt="doctor"
          />
          <img
            className="rounded-2xl shadow-md"
            src="https://images.unsplash.com/photo-1584515933487-779824d29309"
            alt="patient care"
          />
          <img
            className="rounded-2xl shadow-md"
            src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
            alt="therapy"
          />
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gradient-to-r from-blue-200 to-green-200 py-16 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold">Wellness Marketplace</h3>
            <p className="mt-2 text-sm text-blue-600">
              A modern healthcare & wellness appointment platform for patients
              and practitioners.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm text-blue-600">
              <li>About Us</li>
              <li>Practitioners</li>
              <li>Appointments</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Support</h4>
            <p className="text-sm text-blue-600">
              Email: support@wellnessmarketplace.com
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-blue-800 mt-8">
          © 2026 Wellness Marketplace. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

/* ===== Feature Card ===== */
const Feature = ({ icon, title, text }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
    <div className="text-3xl text-green-600 flex justify-center mb-4">
      {icon}
    </div>
    <h4 className="font-semibold text-lg">{title}</h4>
    <p className="text-sm text-gray-500 mt-2">{text}</p>
  </div>
);

