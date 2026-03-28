import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function StudentRegister() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    if (!username || !password || !confirmPassword) {
      setError("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/student/register", {
        username,
        password,
      });

      setSuccess(res.data.message || "Registration successful");
      setTimeout(() => navigate("/student-login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="container">
      <div className="login-section">
        <h2>Student Register</h2>
        <p>Create your student account</p>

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
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}

        <button className="login-btn" onClick={handleRegister}>
          Register
        </button>

        <p className="signup-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/student-login")}>Login</span>
        </p>
      </div>

      <div className="welcome-section">
        <h1>Welcome</h1>
        <h2>Student Registration</h2>
        <p>Register to submit and track complaints</p>
        <div className="illustration"></div>
      </div>
    </div>
  );
}

export default StudentRegister;
