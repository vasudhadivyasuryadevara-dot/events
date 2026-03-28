import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./styles.css";

function Layout() {
  return (
    <>
      <header className="header">
        <h2>KL University Event Scheduler</h2>
        <nav>
          <Link to="/">Home</Link>
        </nav>
      </header>

      <div className="content">
        <Outlet />
      </div>

      <footer className="footer">
        <p>© KL University Vaddeswaram</p>
      </footer>
    </>
  );
}

export default Layout;