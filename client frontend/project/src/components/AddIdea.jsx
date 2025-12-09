import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Sidebar from "./Sidebar";
import "../styles/Auth.css";

const AddIdea = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log("📝 Form submitted:", { title, description });
    
    if (!title || !description) {
      toast.error("Please fill all fields!");
      return;
    }

    if (title.trim().length < 3) {
      toast.error("Title must be at least 3 characters!");
      return;
    }

    if (description.trim().length < 10) {
      toast.error("Description must be at least 10 characters!");
      return;
    }

    setLoading(true);

    try {
      // Get existing ideas from localStorage
      const existingIdeas = JSON.parse(localStorage.getItem('ideas') || '[]');
      
      // Create new idea
      const newIdea = {
        _id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        user: {
          _id: localStorage.getItem('userId') || 'demo-user',
          name: localStorage.getItem('userName') || 'Demo User'
        },
        likes: 0,
        likedBy: [],
        comments: [],
        createdAt: new Date()
      };
      
      // Add to existing ideas
      const updatedIdeas = [newIdea, ...existingIdeas];
      
      // Save to localStorage
      localStorage.setItem('ideas', JSON.stringify(updatedIdeas));
      
      console.log("✅ Idea saved:", newIdea);
      toast.success("Idea created successfully!");
      
      setTimeout(() => {
        navigate("/dashboard");
      }, 500);
    } catch (error) {
      console.error("❌ Error:", error);
      toast.error("Failed to create idea");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ marginBottom: '30px' }}>Add New Idea</h1>
          <form onSubmit={handleSubmit} className="idea-form">
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                placeholder="Enter a catchy title for your idea"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                minLength={3}
              />
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                placeholder="Describe your idea in detail... What problem does it solve? How will it work?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="8"
                required
                minLength={10}
                style={{ resize: 'vertical' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button 
                type="submit" 
                disabled={loading} 
                className="auth-button"
                style={{ flex: 1 }}
              >
                {loading ? "Creating..." : "Create Idea"}
              </button>
              <button 
                type="button" 
                onClick={() => navigate("/dashboard")} 
                className="auth-button"
                style={{ 
                  flex: 1,
                  background: '#6c757d',
                  borderColor: '#6c757d'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddIdea;



