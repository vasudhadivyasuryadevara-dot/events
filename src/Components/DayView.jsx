import React, { useState, useEffect } from "react";

function DayView() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const today = new Date();

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  const dayEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate.getFullYear() === today.getFullYear() &&
           eventDate.getMonth() === today.getMonth() &&
           eventDate.getDate() === today.getDate();
  });

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h3>
        {today.toLocaleString("default", { weekday: "long" })} -{" "}
        {today.toLocaleString("default", { month: "long" })} {today.getDate()}, {today.getFullYear()}
      </h3>
      <div style={{ border: "2px solid gray", padding: "20px", minHeight: "200px", backgroundColor: "#8dfb94" }}>
        {dayEvents.length === 0 ? (
          <p>No events for today</p>
        ) : (
          dayEvents.map(event => (
            <div key={event.id} style={{ backgroundColor: "#d1ecf1", marginBottom: "10px", padding: "10px", borderRadius: "5px" }}>
              <strong>{event.name}</strong>
              <p>{event.description}</p>
              <p><strong>Venue:</strong> {event.venue}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DayView;