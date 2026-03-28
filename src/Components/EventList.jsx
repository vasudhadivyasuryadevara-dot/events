import React, { useState, useEffect } from "react";
import "./styles.css";

function EventList() {
  const [events, setEvents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    date: "",
    description: "",
    venue: ""
  });

  // Fetch events from API
  const loadEvents = async () => {
    try {
      const res = await fetch("http://localhost:5000/events");
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Only show present & future events
  const filteredEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    eventDate.setHours(0, 0, 0, 0);
    return eventDate >= today;
  });

  // Delete event from API
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/events/${id}`, { method: "DELETE" });
      setEvents(events.filter(event => event.id !== id));
    } catch (err) {
      console.error("Error deleting event:", err);
    }
  };

  // Start editing
  const handleEdit = (event) => {
    setEditingId(event.id);
    setEditData(event);
  };

  // Save edited event to API
  const handleSave = async () => {
    try {
      await fetch(`http://localhost:5000/events/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData)
      });

      setEvents(events.map(ev => ev.id === editingId ? { ...editData } : ev));
      setEditingId(null);
    } catch (err) {
      console.error("Error updating event:", err);
    }
  };

  return (
    <div className="manage-container">
      <h2 className="event-title">Manage Events (Present & Future)</h2>

      {filteredEvents.length === 0 ? (
        <p style={{ textAlign: "center" }}>No Upcoming Events</p>
      ) : (
        filteredEvents.map(event => (
          <div key={event.id} className="manage-card">

            {editingId === event.id ? (
              <div style={{ width: "100%" }}>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                />

                <input
                  type="date"
                  value={editData.date}
                  onChange={(e) =>
                    setEditData({ ...editData, date: e.target.value })
                  }
                />

                <textarea
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({ ...editData, description: e.target.value })
                  }
                />

                <input
                  type="text"
                  value={editData.venue}
                  onChange={(e) =>
                    setEditData({ ...editData, venue: e.target.value })
                  }
                />

                <div className="manage-buttons">
                  <button className="save-btn" onClick={handleSave}>
                    Save
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <h4>{event.name}</h4>
                  <span className="date-badge">{event.date}</span>
                </div>

                <div className="card-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(event)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(event.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default EventList;