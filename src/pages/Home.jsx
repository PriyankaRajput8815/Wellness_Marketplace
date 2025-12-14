 import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Your Wellness, Our Priority</h1>
          <p>
            Book trusted wellness therapies, connect with certified
            practitioners, and take control of your health journey.
          </p>
          <button className="hero-btn">Explore Therapies</button>
        </div>

        <div className="hero-image">
          <img
            src="https://manospandana.in/wp-content/uploads/Your-First-Appointment-with-a-Psychologist.webp"
            alt="Wellness"
          />
        </div>
      </section>

      {/* Therapies Section */}
      <section className="therapies">
        <h2>Our Therapies</h2>

        <div className="therapy-grid">
          <div className="therapy-card">Physiotherapy</div>
          <div className="therapy-card">Acupuncture</div>
          <div className="therapy-card">Ayurveda</div>
          <div className="therapy-card">Chiropractic Care</div>
          <div className="therapy-card">Yoga Therapy</div>
          <div className="therapy-card">Mental Wellness</div>
        </div>
      </section>
    </div>
  );
}

