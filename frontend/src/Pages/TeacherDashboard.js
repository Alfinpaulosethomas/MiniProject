import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import "./TeacherDashboard.css";

const FORWARD_FLOW = {
  FACULTY: ["CFA", "HOD", "Higher Authorities"],
  CFA: ["HOD", "Higher Authorities"],
  HOD: ["Higher Authorities"],
  "HIGHER AUTHORITIES": [],
};

function TeacherDashboard() {
  const [activePage, setActivePage] = useState("complaints");
  const [complaints, setComplaints] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [forwardingId, setForwardingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const authority = localStorage.getItem("authority");
  const username = localStorage.getItem("username");

  const fetchTeacherData = useCallback(async () => {
    if (authority) {
      const complaintRes = await axios.get(
        `http://localhost:5000/api/faculty/complaints/${encodeURIComponent(
          authority
        )}`,
        {
          params: { username },
        }
      );
      setComplaints(complaintRes.data);
    } else {
      setComplaints([]);
    }

    if (!username) {
      setFeedbacks([]);
      return;
    }

    const feedbackRes = await axios.get(
      `http://localhost:5000/api/faculty/feedbacks/${encodeURIComponent(
        username
      )}`
    );
    setFeedbacks(feedbackRes.data);
  }, [authority, username]);

  useEffect(() => {
    const loadData = async () => {
      if (!username) {
        setError("No teacher username found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        await fetchTeacherData();
      } catch (fetchError) {
        setError("Unable to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [username, fetchTeacherData]);

  const handleForwardComplaint = async (complaintId, targetAuthority) => {
    if (!targetAuthority) return;

    try {
      setForwardingId(complaintId);
      await axios.patch(
        `http://localhost:5000/api/faculty/complaints/${complaintId}/forward`,
        { targetAuthority }
      );
      await fetchTeacherData();
    } catch (forwardError) {
      alert("Unable to forward complaint");
    } finally {
      setForwardingId("");
    }
  };

  const forwardOptions = FORWARD_FLOW[String(authority || "").toUpperCase()] || [];

  const handleLogout = () => {
    localStorage.removeItem("facultyId");
    localStorage.removeItem("username");
    localStorage.removeItem("authority");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  return (
    <div className="teacher-dashboard-wrapper">
      <div className="teacher-sidebar">
        <h2 className="teacher-logo">Teacher Portal</h2>
        <ul className="teacher-menu">
          <li
            className={activePage === "complaints" ? "active" : ""}
            onClick={() => setActivePage("complaints")}
          >
            Complaints Raised
          </li>
          <li
            className={activePage === "feedbacks" ? "active" : ""}
            onClick={() => setActivePage("feedbacks")}
          >
            Feedbacks Received
          </li>
          <li className="teacher-logout-menu" onClick={handleLogout}>
            Logout
          </li>
        </ul>
      </div>

      <div className="teacher-content">
        <div className="teacher-header">
          <h1>Teacher Dashboard</h1>
          <p>Authority: {authority || "N/A"}</p>
        </div>

        {loading && <p>Loading dashboard...</p>}
        {error && <p className="teacher-error">{error}</p>}

        {!loading && !error && activePage === "feedbacks" && (
          <div className="section-card">
              <h2>Feedbacks Received</h2>
              {feedbacks.length === 0 && <p>No feedback messages found.</p>}
              {feedbacks.length > 0 && (
                <div className="feedback-list">
                  {feedbacks.map((item) => (
                    <div key={item._id} className="feedback-item">
                      <p>{item.feedbackText}</p>
                      <span>{new Date(item.createdAt).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
          </div>
        )}

        {!loading && !error && activePage === "complaints" && (
          <div className="section-card">
              <h2>Complaints Raised</h2>
              {complaints.length === 0 && <p>No complaints for this authority.</p>}
              {complaints.length > 0 && (
                <div className="complaints-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Against</th>
                        <th>Forwarded To</th>
                        <th>Complaint</th>
                        <th>Status</th>
                        <th>Forward</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {complaints.map((item) => (
                        <tr key={item._id}>
                          <td>{item.selectedAuthority}</td>
                          <td>{item.forwardedTo || "-"}</td>
                          <td>{item.complaintText}</td>
                          <td>{item.status}</td>
                          <td>
                            {forwardOptions.length === 0 ? (
                              "-"
                            ) : (
                              <select
                                className="forward-select"
                                value=""
                                disabled={forwardingId === item._id}
                                onChange={(e) =>
                                  handleForwardComplaint(item._id, e.target.value)
                                }
                              >
                                <option value="">Forward to...</option>
                                {forwardOptions.map((target) => (
                                  <option key={target} value={target}>
                                    {target}
                                  </option>
                                ))}
                              </select>
                            )}
                          </td>
                          <td>{new Date(item.createdAt).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TeacherDashboard;
