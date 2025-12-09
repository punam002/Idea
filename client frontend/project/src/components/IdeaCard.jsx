import React, { useState } from "react";
import { toast } from "react-toastify";
import "../styles/IdeaCard.css";

const IdeaCard = ({ idea, onEdit, onDelete, onUpdate }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(idea.likes || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(idea.comments || []);
  const [loading, setLoading] = useState(false);

  const currentUserId = localStorage.getItem("userId") || "demo-user";
  const isOwner = idea.user?._id === currentUserId || true; // For presentation, show all buttons

  // Like button functionality (Line ~20)
  const handleLike = () => {
    console.log("❤️ Like button clicked!");
    if (liked) {
      setLikes(Math.max(0, likes - 1));
      setLiked(false);
      toast.info("Unliked!");
    } else {
      setLikes(likes + 1);
      setLiked(true);
      toast.success("Liked! ❤️");
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) {
      toast.error("Please enter a comment!");
      return;
    }

    console.log("💬 Adding comment:", commentText);

    const newComment = {
      _id: Date.now().toString(),
      text: commentText,
      userName: localStorage.getItem("userName") || "Demo User",
      user: { name: localStorage.getItem("userName") || "Demo User" },
      createdAt: new Date(),
    };

    setComments([...comments, newComment]);
    setCommentText("");
    toast.success("Comment added!");
  };

  const handleDeleteComment = (commentId) => {
    console.log("🗑️ Deleting comment:", commentId);
    setComments(comments.filter((c) => c._id !== commentId));
    toast.success("Comment deleted!");
  };

  const handleEdit = () => {
    console.log("✏️ Edit button clicked!");
    if (onEdit) {
      onEdit();
    } else {
      toast.info("Edit functionality");
    }
  };

  const handleDelete = () => {
    console.log("🗑️ Delete button clicked!");
    if (window.confirm("Are you sure you want to delete this idea?")) {
      if (onDelete) {
        onDelete();
      } else {
        toast.success("Idea deleted!");
      }
    }
  };

  return (
    <div className="idea-card">
      <div className="idea-card-header">
        <h3>{idea.title}</h3>
        <span className="idea-author">By {idea.user?.name || "Unknown"}</span>
      </div>

      <p className="idea-description">{idea.description}</p>

      <div className="idea-card-footer">
        {/* Like button UI (Line ~90) */}
        <button
          className={`like-btn ${liked ? "liked" : ""}`}
          onClick={handleLike}
          style={{ cursor: "pointer" }}
        >
          ❤️ {likes}
        </button>

        <button
          className="comment-btn"
          onClick={() => {
            console.log("💬 Comment button clicked!");
            setShowComments(!showComments);
          }}
          style={{ cursor: "pointer" }}
        >
          💬 {comments.length}
        </button>

        <div className="idea-card-actions">
          <button
            className="edit-btn"
            onClick={handleEdit}
            style={{ cursor: "pointer" }}
          >
            ✏️ Edit
          </button>
          <button
            className="delete-btn"
            onClick={handleDelete}
            style={{ cursor: "pointer" }}
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      {showComments && (
        <div className="comments-section">
          <h4>Comments</h4>

          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" disabled={loading}>
              {loading ? "..." : "Post"}
            </button>
          </form>

          <div className="comments-list">
            {comments.length === 0 ? (
              <p
                style={{
                  textAlign: "center",
                  color: "#999",
                  padding: "20px",
                }}
              >
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <div key={comment._id} className="comment-item">
                  <div className="comment-header">
                    <strong>{comment.userName || comment.user?.name}</strong>
                    <span className="comment-date">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p>{comment.text}</p>
                  <button
                    className="delete-comment-btn"
                    onClick={() => handleDeleteComment(comment._id)}
                    style={{ cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeaCard;