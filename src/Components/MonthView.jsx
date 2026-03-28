import React, { useState, useEffect } from "react";

function MonthView() {
  const [events, setEvents] = useState([]);
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, []);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];

  for (let i = 0; i < firstDay; i++) days.push(null);// if month start from monday then keep sunday as empty
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  return (
    <div>
      <h3>{today.toLocaleString("default", { month: "long" })} {year}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "5px" }}>
        {days.map((day, idx) => {
          if (!day) return <div key={idx}></div>;

          const dayEvents = events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.getFullYear() === year && eventDate.getMonth() === month && eventDate.getDate() === day;
          });

          const isToday = day === today.getDate();

          return (
            <div key={idx} style={{ border: "1px solid gray", minHeight: "100px", padding: "5px", backgroundColor: isToday ? "#8dfb94" : "white" }}>
              <strong>{day}</strong>
              {dayEvents.map(event => (
                <div key={event.id} style={{ fontSize: "12px", backgroundColor: "#d1ecf1", marginTop: "3px", padding: "2px", borderRadius: "4px" }}>
                  {event.name}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MonthView;