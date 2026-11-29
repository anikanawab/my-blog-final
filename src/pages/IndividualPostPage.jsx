import CommentSection from "../components/CommentSection";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

function IndividualPostPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(response => response.json())
      .then(data => setPost(data))
      .catch(error => console.log(error));
  }, [id]);

  useEffect(() => {
    if (post) {
      fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
        .then(response => response.json())
        .then(data => setUser(data))
        .catch(error => console.log(error));
    }
  }, [post]);

  if (!post) {
    return <p>Loading post...</p>;
  }

  return (
    <main>
      <Link to="/posts">Back to Blog Posts</Link>

      <div className="blog-card">
        <h1>{post.title}</h1>

        {user && (
          <p>By {user.name} | {user.email}</p>
        )}

        <p>{post.body}</p>

        <CommentSection postId={id} />
      </div>
    </main>
  );
}

export default IndividualPostPage;




