import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>IdeaHub</h2>
      </div>
      <div
        className={`sidebar-item ${location.pathname === "/dashboard" ? "active" : ""}`}
        onClick={() => {
          console.log("Navigating to dashboard");
          navigate("/dashboard");
        }}
        style={{ cursor: 'pointer' }}
      >
        🏠 Dashboard
      </div>
      <div
        className={`sidebar-item ${location.pathname === "/my-ideas" ? "active" : ""}`}
        onClick={() => {
          console.log("Navigating to my-ideas");
          navigate("/my-ideas");
        }}
        style={{ cursor: 'pointer' }}
      >
        💡 My Ideas
      </div>
      <div
        className={`sidebar-item ${location.pathname === "/add-idea" ? "active" : ""}`}
        onClick={() => {
          console.log("Navigating to add-idea");
          navigate("/add-idea");
        }}
        style={{ cursor: 'pointer' }}
      >
        ➕ Add Idea
      </div>
      <button 
        className="logout-btn" 
        onClick={handleLogout}
        style={{ cursor: 'pointer' }}
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;