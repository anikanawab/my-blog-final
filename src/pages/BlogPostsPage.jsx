import { useState, useEffect } from "react";
import { Link } from "react-router";
import BlogPost from "../components/BlogPost";

function BlogPostsPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => response.json())
      .then(data => setPosts(data))
      .catch(error => console.log(error));
  }, []);

  return (
    <main id="home">
      <h1>My Blog Posts</h1>

      {posts.map((post) => (
        <div className="blog-card" key={post.id}>
          <BlogPost
            title={post.title}
            content={post.body.substring(0, 100)}
          />

          <Link to={`/post/${post.id}`}>
            Read Full Post
          </Link>
        </div>
      ))}
    </main>
  );
}

export default BlogPostsPage;


