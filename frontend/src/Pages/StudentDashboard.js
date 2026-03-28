import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedAuthority, setSelectedAuthority] = useState("");
  const [authorityComplaintText, setAuthorityComplaintText] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const [stats, setStats] = useState({
    total: 0,
    resolved: 0,
    pending: 0,
  });
     
  let person="CFA"
  if (selectedAuthority==="CFA")
  {
    person="HOD"
  }
  const studentId = localStorage.getItem("studentId");

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/student/stats/${studentId}`
      );
      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (studentId) {
      fetchStats();
    }
  }, [studentId]);

  const handleSubmitAuthorityComplaint = async () => {
    if (!selectedAuthority || !authorityComplaintText) {
      alert("Please select authority and write complaint");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/complaints/create", {
        complaintText: authorityComplaintText,
        selectedAuthority,
        studentId,
      });

      alert("Complaint submitted successfully");
      setSelectedAuthority("");
      setAuthorityComplaintText("");
      fetchStats();
    } catch (error) {
      alert("Error submitting complaint");
    }
  };

  const handleSubmitFeedback = async () => {
    if (!teacherName || !feedbackText) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/complaints/feedback", {
        teacherName,
        feedbackText,
        studentId,
      });

      alert("Feedback submitted successfully");
      setTeacherName("");
      setFeedbackText("");
    } catch (error) {
      alert("Error submitting feedback");
    }
  };

  return (
    <div className="dashboard-wrapper">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo">Student Portal</h2>

        <ul className="menu">
          <li
            className={activePage === "dashboard" ? "active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            Dashboard
          </li>
          <li
            className={activePage === "mycomplaints" ? "active" : ""}
            onClick={() => setActivePage("mycomplaints")}
          >
            Lodge Complaint
          </li>
          <li
            className={activePage === "feedback" ? "active" : ""}
            onClick={() => setActivePage("feedback")}
          >
            Write Feedback
          </li>
          <li
            className="logout"
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
          >
            Logout
          </li>
        </ul>
      </div>

      {/* CONTENT */}
      <div className="dashboard-content">
        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <>
            <h1>Welcome, Student</h1>
            <p>Here you can manage your complaints and feedback</p>

            <div className="stats">
              <div className="stat-card">
                <h3>Complaints Raised</h3>
                <span>{stats.total}</span>
              </div>
              <div className="stat-card">
                <h3>Resolved</h3>
                <span>{stats.resolved}</span>
              </div>
              <div className="stat-card">
                <h3>Pending</h3>
                <span>{stats.pending}</span>
              </div>
            </div>
          </>
        )}

        {/* LODGE COMPLAINT - AUTHORITY SELECTION */}
        {activePage === "mycomplaints" && (
          <div>
            <h1>Raise Complaint Against</h1>
            <p>Select the concerned authority</p>

            <div className="authority-buttons">
              <button onClick={() => setSelectedAuthority("HOD")}>HOD</button>
              <button onClick={() => setSelectedAuthority("CFA")}>CFA</button>
              <button onClick={() => setSelectedAuthority("Faculty")}>
                Faculty
              </button>
              <button onClick={() => setSelectedAuthority("Higher Authorities")}>
                Higher Authorities
              </button>
              
            </div>

            {/* AUTHORITY COMPLAINT FORM */}
            {selectedAuthority && (
              <div className="complaint-form authority-form">
                <h2>Complaint Against {selectedAuthority}</h2>

                <textarea
                  placeholder={`Write your complaint against ${selectedAuthority}...This complaint will be forwarded to ${person}`}
                  rows="6"
                  value={authorityComplaintText}
                  onChange={(e) => setAuthorityComplaintText(e.target.value)}
                ></textarea>

                <button
                  className="submit-btn"
                  onClick={handleSubmitAuthorityComplaint}
                >
                  Submit Complaint
                </button>
              </div>
            )}
          </div>
        )}

        {/* WRITE FEEDBACK */}
        {activePage === "feedback" && (
          <div className="complaint-form">
            <h1>Write Feedback</h1>

            <select
              className="teacher-select"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
            >
              <option value="">Select Teacher</option>
              <option>Dr. A. Kumar</option>
              <option>Prof. Amala</option>
              <option>Prof. S. Mehta</option>
              <option>Ms. R. Sharma</option>
              <option>Mr. P. Joseph</option>
              <option>Mrs. N. Iyer</option>
            </select>

            <textarea
              placeholder="Write your feedback here..."
              rows="6"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
            ></textarea>

            <button className="submit-btn" onClick={handleSubmitFeedback}>
              Submit Feedback
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default StudentDashboard;
