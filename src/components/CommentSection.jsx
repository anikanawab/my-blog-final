import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import CommentForm from "./CommentForm";

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    setComments([]);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then(response => response.json())
      .then(data => setComments(data))
      .catch(error => console.log(error));
  }, [postId]);

  function addComment(comment) {
    if (!user) {
      return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        postId: Number(postId),
        name: comment.name,
        body: comment.body
      })
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to post comment");
        }
        return response.json();
      })
      .then(data => {
        setComments(previous => [...previous, data]);
      })
      .catch(error => console.log(error));
  }

  return (
    <div>
      <h2>Comments</h2>

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        comments.map((comment, index) => (
          <div className="comment" key={index}>
            <strong>{comment.name}</strong>
            <p>{comment.body}</p>
          </div>
        ))
      )}

      {user ? (
        <CommentForm addComment={addComment} />
      ) : (
        <p>
          Please <Link to="/login">login</Link> to leave a comment!
        </p>
      )}
    </div>
  );
}

export default CommentSection;




