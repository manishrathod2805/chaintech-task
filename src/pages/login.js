import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";

// Login component
// Handles user login and sends user data to parent component
export default function Login({ onLogin }) {

  // State to store email and password input values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Called when the login form is submitted
  const handleSubmit = (e) => {
    e.preventDefault();

    // Send login data to parent (App component)
    onLogin({
      email: email,
      password: password,
      name: "User", // default name for demo purpose
    });
  };

  return (
    <div className="container">
      <h2>Login</h2>

      {/* Login form */}
      <form onSubmit={handleSubmit}>

        {/* Email input field */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password input field */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Submit button */}
        <button type="submit">
          Login
        </button>
      </form>

      {/* Link to registration page */}
      <p>
        New user? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
