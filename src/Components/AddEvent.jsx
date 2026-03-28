import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";

function AddEvent() {
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    name: "",
    date: "",
    description: "",
    venue: ""
  });

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!event.name || !event.date || !event.description || !event.venue) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...event })
      });

      if (response.ok) {
        alert("Event Added Successfully ✅");
        navigate("/admin/events");
      } else {
        alert("Failed to add event");
      }
    } catch (error) {
      console.error("Error adding event:", error);
      alert("Error adding event");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Event Name"
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="date"
          name="date"
          onChange={handleChange}
        />
        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="venue"
          placeholder="Venue"
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Event</button>
      </form>
    </div>
  );
}

export default AddEvent;