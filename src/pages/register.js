import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./register.css";

// Register component
// Used to create a new user account
export default function Register({ onRegister }) {

  // State to store registration form data
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Runs when the register form is submitted
  const handleSubmit = (e) => {
    e.preventDefault();

    // Send registration data to parent component
    onRegister(form);
  };

  return (
    <div className="container">
      <h2>Register</h2>

      {/* Registration form */}
      <form onSubmit={handleSubmit}>

        {/* Name input */}
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        {/* Email input */}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {/* Password input */}
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {/* Submit button */}
        <button type="submit">
          Register
        </button>
      </form>

      {/* Navigation link */}
      <p>
        Already registered? <Link to="/">Login</Link>
      </p>
    </div>
  );
}
