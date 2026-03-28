import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import bg from "../Images/bg.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      {/* Left Section */}
      <div className="home-left">
        <h1>College Complaint Management System</h1>
        <p>Select your login method</p>

        <div className="card-container">
          <div className="login-card" onClick={() => navigate("/student-login")}>
            <h2>Student</h2>
            <span>Login as Student</span>
          </div>

          <div className="login-card" onClick={() => navigate("/teacher-login")}>
            <h2>Teacher</h2>
            <span>Login as Teacher</span>
          </div>
        </div>

        <button
          className="register-btn"
          onClick={() => navigate("/student-register")}
        >
          Register as Student
        </button>
      </div>

      {/* Right Section */}
      <div
        className="home-right"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>
    </div>
  );
}

export default Home;
