import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

 
  const users = [
    { username: "admin", password: "admin123", role: "admin" },
    { username: "student", password: "student123", role: "student" }
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    const validUser = users.find(
      (user) =>
        user.username === username && user.password === password
    );

    if (validUser) {
      if (validUser.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } else {
      setError("Invalid Username or Password");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label>Username:</label><br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password:</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

    </div>
  );
}

export default Login;