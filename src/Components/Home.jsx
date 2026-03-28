import React from "react";
import { Link } from "react-router-dom";
import "./styles.css";
function Home() {
  return (

<div className="home-container">
  <h1 className="home-title">Welcome to Event Scheduling System</h1>
 <Link to="/login">
  <button className="login-btn">Login</button>
     </Link>
</div>

  );
}

export default Home;