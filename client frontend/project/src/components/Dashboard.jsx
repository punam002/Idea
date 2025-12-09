import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../config/api";
import Sidebar from "./Sidebar";
import IdeaCard from "./IdeaCard";
import { mockIdeas } from "../mockData";
import "../styles/Dashboard.css";

const Dashboard = () => {
  // Initial mock data
  const initialMockIdeas = [
    {
      _id: "1",
      title: "AI-Powered Study Assistant",
      description: "An intelligent assistant that helps students learn better using personalized AI recommendations and adaptive learning paths.",
      user: { _id: "u1", name: "John Doe" },
      likes: 0,  // 0 se start
      likedBy: [],
      comments: [],
      createdAt: new Date()
    },
    {
      _id: "2",
      title: "Smart Campus Navigation",
      description: "AR-based navigation system for campus buildings with real-time location tracking and event notifications.",
      user: { _id: "u2", name: "Jane Smith" },
      likes: 0,  // 0 se start
      likedBy: [],
      comments: [],
      createdAt: new Date()
    },
    {
      _id: "3",
      title: "Collaborative Note Sharing",
      description: "Platform for students to share and collaborate on notes with version control and real-time editing.",
      user: { _id: "u3", name: "Mike Johnson" },
      likes: 0,  // 0 se start
      likedBy: [],
      comments: [],
      createdAt: new Date()
    }
  ];

  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadIdeas();
  }, []);

  const loadIdeas = () => {
    try {
      // Get ideas from localStorage
      const savedIdeas = JSON.parse(localStorage.getItem('ideas') || '[]');
      
      // Combine with mock ideas
      const allIdeas = [...savedIdeas, ...initialMockIdeas];
      
      console.log("📚 Loaded ideas:", allIdeas.length);
      setIdeas(allIdeas);
    } catch (error) {
      console.error("Error loading ideas:", error);
      setIdeas(initialMockIdeas);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this idea?")) {
      try {
        // Remove from state
        const updatedIdeas = ideas.filter(idea => idea._id !== id);
        setIdeas(updatedIdeas);
        
        // Update localStorage (only saved ideas, not mock ones)
        const savedIdeas = updatedIdeas.filter(idea => 
          !['1', '2', '3', '4'].includes(idea._id)
        );
        localStorage.setItem('ideas', JSON.stringify(savedIdeas));
        
        toast.success("Idea deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete idea");
      }
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>All Ideas ({ideas.length})</h1>
          <button 
            onClick={() => {
              console.log("Add Idea button clicked!");
              navigate("/add-idea");
            }} 
            className="auth-button"
            style={{ cursor: 'pointer' }}
          >
            ➕ Add New Idea
          </button>
        </div>
        {loading ? (
          <div className="loading">Loading ideas...</div>
        ) : ideas.length === 0 ? (
          <div className="empty-state">
            <h3>No ideas yet!</h3>
            <p>Be the first to share your idea.</p>
            <button 
              onClick={() => navigate("/add-idea")} 
              className="auth-button"
              style={{ marginTop: '20px', cursor: 'pointer' }}
            >
              ➕ Add First Idea
            </button>
          </div>
        ) : (
          <div className="ideas-grid">
            {ideas.map((idea) => (
              <IdeaCard
                key={idea._id}
                idea={idea}
                onEdit={() => navigate(`/edit-idea/${idea._id}`)}
                onDelete={() => handleDelete(idea._id)}
                onUpdate={loadIdeas}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;