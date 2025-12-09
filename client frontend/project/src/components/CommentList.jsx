import React from "react";

const CommentList = ({ comments }) => {
  return (
    <div className="comment-list">
      {comments?.map((c, index) => (
        <p key={index}>💬 {c.text}</p>
      ))}
    </div>
  );
};

export default CommentList;
