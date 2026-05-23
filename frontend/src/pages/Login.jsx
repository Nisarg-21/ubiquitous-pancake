import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "../styles/Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("login/", { username, password });
      login(res.data);
      navigate("/");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="login-shell">
      <div className="login-card">
        <div className="login-brand">
          <div>
            <div className="logo-mark">U</div>
            <div className="meta">UGAC · Academic Council</div>
          </div>
          <div>
            <h1 className="serif">
              Course<br />Registration <em>Portal</em>
            </h1>
            <p className="tag">
              Browse open offerings, manage registrations,
              and track approvals — all in one place.
            </p>
          </div>
          <div className="meta">Spring · 2026 · Cycle 03</div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Sign in to continue</h2>
          <p className="lead">
            Use your institute credentials.
          </p>

          <div className="field">
            <label>Username</label>
            <input
              type="text"
              placeholder="e.g. 25b0325@iitb.ac.in"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <div className="err is-visible">{error}</div>}
          </div>

          <button type="submit" className="btn primary full lg">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;