import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = localStorage.getItem("token");
  const isLandingPage = location.pathname === "/";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className={`navbar ${isLandingPage ? "navbar-transparent" : ""}`}>
      <div className="navbar-brand" onClick={() => navigate("/")}>
        IdeaHub
      </div>
      <div className="navbar-links">
        {isAuthenticated ? (
          <>
            <button onClick={() => navigate("/dashboard")}>Dashboard</button>
            <button onClick={handleLogout} className="logout-button">Logout</button>
          </>
        ) : (
          <>
            <button className="secondary" onClick={() => navigate("/login")}>
              Login
            </button>
            <button onClick={() => navigate("/signup")}>Sign Up</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;