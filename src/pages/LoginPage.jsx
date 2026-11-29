import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { user, login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (username.trim() === "" || password.trim() === "") {
      setError("Please enter a username and password.");
      return;
    }

    if (login(username, password)) {
      navigate("/posts");
    } else {
      setError("Login failed.");
    }
  }

  if (user) {
    return (
      <main className="login-page">
        <h2>You are already logged in!</h2>
        <button onClick={() => navigate("/posts")}>
          Go to Blog Posts
        </button>
      </main>
    );
  }

  return (
    <main className="login-page">
      <h1>Login ♡</h1>
      <p>Login to explore my blog!</p>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>
    </main>
  );
}

export default LoginPage;
