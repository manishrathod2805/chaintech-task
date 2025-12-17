import React, { useState } from "react";
import "./account.css";

// Account component
// This page allows the user to view and update their profile details
export default function Account({ user, onUpdate }) {

  // State to store the editable name
  // Optional chaining is used to avoid errors if user is null
  const [name, setName] = useState(user?.name || "");

  // This function runs when the Update button is clicked
  // It sends the updated user data back to the parent component
  const handleUpdate = () => {
    onUpdate({
      ...user,   // keep existing user data
      name: name // update only the name
    });
  };

  return (
    <div className="container">
      <h2>My Account</h2>

      {/* Display user email (read-only) */}
      <p>
        <strong>Email:</strong> {user.email}
      </p>

      {/* Input field to edit user name */}
      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />

      {/* Button to save updated information */}
      <button onClick={handleUpdate}>
        Update
      </button>
    </div>
  );
}
