import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar({ theme, toggleTheme }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>

      <Link to="/posts">Blog Posts</Link>

      <Link to="/post/1">Individual Post</Link>

      <Link to="/contact">Contact</Link>

      {user ? (
        <>
          <span>Hi, {user.username}!</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}

      <button onClick={toggleTheme}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;

