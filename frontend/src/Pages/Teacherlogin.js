import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function TeacherLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/faculty/login", {
        username,
        password,
      });

      localStorage.setItem("role", res.data.role);
      localStorage.setItem("facultyId", res.data.facultyId);
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("authority", res.data.authority);

      navigate("/teacher-dashboard");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <div className="login-section">
        <h2>Teacher Login</h2>
        <p>Enter your account details</p>

        <input
          type="text"
          placeholder="Teacher ID"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error-text">{error}</p>}

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>

      <div className="welcome-section">
        <h1>Welcome to</h1>
        <h2>Teacher Portal</h2>
        <p>Login to manage student complaints</p>
        <div className="illustration"></div>
      </div>
    </div>
  );
}

export default TeacherLogin;
