import React from "react";
import { Link } from "react-router-dom";
import "./styles.css";

function AdminDashboard() {
  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">Admin Dashboard</h2>

      {/* ===== FIRST ROW (Past, Present, Future) ===== */}
      <div className="dashboard-row">
        <Link to="/admin/past" className="dashboard-card highlight-card">
          <h3> Past Events</h3>
          <p>View completed events</p>
        </Link>

        <Link to="/admin/present" className="dashboard-card highlight-card">
          <h3 > Present Events</h3>
          <p>View today's events</p>
        </Link>

        <Link to="/admin/future" className="dashboard-card highlight-card">
          <h3>Future Events</h3>
          <p>View upcoming events</p>
        </Link>
      </div>

      {/* ===== SECOND ROW ===== */}
      <div className="dashboard-row">
        <Link to="/admin/calendar" className="dashboard-card">
          <h3> Calendar</h3>
          <p>Month, Week & Day View</p>
        </Link>

        <Link to="/admin/add" className="dashboard-card">
          <h3>Add Event</h3>
          <p>Create a new event</p>
        </Link>

        <Link to="/admin/events" className="dashboard-card">
          <h3> Manage Events</h3>
          <p>Edit or delete events</p>
        </Link>
      </div>

    </div>
  );
}

export default AdminDashboard;