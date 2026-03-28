import React, { useState, useEffect } from "react";

function StudentAllEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, []);

  const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="event-container">
      <h2 className="event-title">All Events</h2>
      {sortedEvents.length === 0 ? (
        <p>No Events Available</p>
      ) : (
        sortedEvents.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-header">
              <span className="event-name">{event.name}</span>
              <span className="date-badge">{event.date}</span>
            </div>
            <p><strong>Venue:</strong> {event.venue}</p>
            <p><strong>Description:</strong> {event.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentAllEvents;