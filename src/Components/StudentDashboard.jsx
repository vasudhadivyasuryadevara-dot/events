import React from "react";
import { Link } from "react-router-dom";
import "./styles.css";

function StudentDashboard() {
  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">Student Dashboard</h2>

      <div className="dashboard-row">

        <Link to="/student/calendar" className="dashboard-card">
          <h3>📅 Calendar</h3>
          <p>View Month, Week & Day Events</p>
        </Link>

        <Link to="/student/events" className="dashboard-card">
          <h3>📋 All Events</h3>
          <p>View Past, Present & Future Events</p>
        </Link>

      </div>

    </div>
  );
}

export default StudentDashboard;