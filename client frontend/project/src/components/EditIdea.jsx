import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../config/api";
import Sidebar from "./Sidebar";

const EditIdea = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchIdea();
  }, []);

  const fetchIdea = async () => {
    try {
      const response = await api.get(`/ideas/${id}`);
      setTitle(response.data.title);
      setDescription(response.data.description);
    } catch (error) {
      toast.error("Failed to fetch idea");
      navigate("/my-ideas");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put(`/ideas/${id}`, { title, description });
      toast.success("Idea updated successfully!");
      navigate("/my-ideas");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update idea");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        <h1>Edit Idea</h1>
        <form onSubmit={handleSubmit} className="idea-form">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="5"
              required
            />
          </div>
          <button type="submit" disabled={loading} className="auth-button">
            {loading ? "Updating..." : "Update Idea"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditIdea;
       