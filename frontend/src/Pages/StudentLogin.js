import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function StudentLogin() {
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
      const res = await axios.post(
        "http://localhost:5000/api/student/login",
        { username, password }
      );

      localStorage.setItem("role", res.data.role);
      localStorage.setItem("studentId", res.data.studentId);

      navigate("/student-dashboard");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <div className="login-section">
        <h2>Student Login</h2>
        <p>Enter your account details</p>

        <input
          type="text"
          placeholder="Username"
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

        <p className="signup-text">
          New student?{" "}
          <span onClick={() => navigate("/student-register")}>Register</span>
        </p>
      </div>

      <div className="welcome-section">
        <h1>Welcome</h1>
        <h2>Student Portal</h2>
        <p>Login to continue</p>
        <div className="illustration"></div>
      </div>
    </div>
  );
}

export default StudentLogin;
