import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { user } = useAuth();

  return (
    <main className="home-page">
      <div className="hero">
        <h1>Welcome to My Blog ♡</h1>

        <p>
          Hi! Welcome to my little corner of the internet.
          Here I share my thoughts, favorite shows,
          and things I find interesting.
        </p>

        {user ? (
          <Link to="/posts" className="home-button">
            Explore Blog
          </Link>
        ) : (
          <Link to="/login" className="home-button">
            Login to Explore
          </Link>
        )}
      </div>

      <div className="home-cards">
        <div className="home-card">
          <h2>Latest Posts ✨</h2>
          <p>Read my newest blog posts!</p>
        </div>

        <div className="home-card">
          <h2>Comments 💬</h2>
          <p>Log in to join the conversation!</p>
        </div>
      </div>
    </main>
  );
}

export default HomePage;
