import { useState } from "react";

function CommentForm({ addComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || comment.trim() === "") {
      return;
    }

    addComment({
      name: name,
      body: comment
    });

    setName("");
    setComment("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Leave a Comment</h3>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <textarea
        placeholder="Write your comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />

      <button type="submit">Submit Comment</button>
    </form>
  );
}

export default CommentForm;
