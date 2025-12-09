import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Sidebar from "./Sidebar";
import IdeaCard from "./IdeaCard";

const MyIdeas = () => {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyIdeas();
  }, []);

  const fetchMyIdeas = () => {
    try {
      // Get current user ID (demo mode)
      const currentUserId = localStorage.getItem("userId") || "demo-user";
      console.log("👤 Current user ID:", currentUserId);
      
      // Get all ideas from localStorage
      const allIdeas = JSON.parse(localStorage.getItem('ideas') || '[]');
      console.log("📚 All ideas:", allIdeas);
      
      // For presentation: Show all user-created ideas (not mock ones)
      const myIdeas = allIdeas.filter(idea => {
        // Only show ideas that user created (have demo-user or current userId)
        return idea.user._id === currentUserId || idea.user._id === 'demo-user';
      });
      
      console.log("✅ My ideas:", myIdeas.length);
      
      // If no ideas, create a sample one for demo
      if (myIdeas.length === 0) {
        const sampleIdea = {
          _id: 'sample-' + Date.now(),
          title: "My First Idea",
          description: "This is a sample idea to get you started. Click 'Add New Idea' to create your own!",
          user: {
            _id: currentUserId,
            name: localStorage.getItem('userName') || 'Demo User'
          },
          likes: 0,
          likedBy: [],
          comments: [],
          createdAt: new Date()
        };
        setIdeas([sampleIdea]);
      } else {
        setIdeas(myIdeas);
      }
    } catch (error) {
      console.error("❌ Error:", error);
      toast.error("Failed to fetch your ideas");
      setIdeas([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this idea?")) {
      try {
        // Get all ideas
        const allIdeas = JSON.parse(localStorage.getItem('ideas') || '[]');
        
        // Remove the idea
        const updatedIdeas = allIdeas.filter(idea => idea._id !== id);
        
        // Save back to localStorage
        localStorage.setItem('ideas', JSON.stringify(updatedIdeas));
        
        // Update state
        setIdeas(ideas.filter(idea => idea._id !== id));
        
        toast.success("Idea deleted successfully!");
      } catch (error) {
        console.error("❌ Error:", error);
        toast.error("Failed to delete idea");
      }
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>My Ideas ({ideas.length})</h1>
          <button onClick={() => navigate("/add-idea")} className="auth-button">
            ➕ Add New Idea
          </button>
        </div>
        {loading ? (
          <p className="loading">Loading...</p>
        ) : ideas.length === 0 ? (
          <div className="empty-state">
            <h3>No ideas yet!</h3>
            <p>Create your first idea to get started.</p>
            <button 
              onClick={() => navigate("/add-idea")} 
              className="auth-button"
              style={{ marginTop: '20px', cursor: 'pointer' }}
            >
              ➕ Create First Idea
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
                onUpdate={fetchMyIdeas}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyIdeas;
