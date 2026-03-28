import React, { useState, useEffect } from "react";

function FutureEvents() {
  const [events, setEvents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, []);

  const today = new Date();
  today.setHours(0,0,0,0);

  const futureEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    eventDate.setHours(0,0,0,0);
    return eventDate > today;
  });

  const toggleDetails = (id) => setSelectedId(selectedId === id ? null : id);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Future Events</h2>
      {futureEvents.length === 0 ? (
        <p>No Future Events</p>
      ) : (
        futureEvents.map(event => (
          <div key={event.id} style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>
            <strong>{event.name}</strong> <br />
            <span>{event.date}</span>
            <br /><br />
            <button onClick={() => toggleDetails(event.id)}>
              {selectedId === event.id ? "Hide Details" : "View Details"}
            </button>
            {selectedId === event.id && (
              <div style={{ marginTop: "10px" }}>
                <p><strong>Description:</strong> {event.description}</p>
                <p><strong>Venue:</strong> {event.venue}</p>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default FutureEvents;