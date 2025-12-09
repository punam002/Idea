import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../styles/Landing.css";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <Navbar />
      <div className="hero-section">
        <div className="hero-content">
          <h1>Turn Your Ideas Into Reality</h1>
          <p>Share, Collaborate, and Build Amazing Projects Together</p>
          <button className="cta-button" onClick={() => navigate("/login")}>
            Get Started
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Landing;

// TEMPORARY DISABLED FOR TESTING
