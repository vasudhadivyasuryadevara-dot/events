import React, { useState, useEffect } from "react";

function WeekView() {
  const [events, setEvents] = useState([]);
  const today = new Date();

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, []);

  const currentDay = today.getDay(); // 0=Sun, 6=Sat
  const firstDayOfWeek = new Date(today);
  firstDayOfWeek.setDate(today.getDate() - currentDay);

  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(firstDayOfWeek);
    day.setDate(firstDayOfWeek.getDate() + i);
    weekDays.push(day);
  }

  return (
    <div>
      <h3>This Week</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "5px" }}>
        {weekDays.map((day, index) => {
          const dayEvents = events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.getFullYear() === day.getFullYear() &&
                   eventDate.getMonth() === day.getMonth() &&
                   eventDate.getDate() === day.getDate();
          });

          const isToday = day.toDateString() === today.toDateString();

          return (
            <div key={index} style={{ border: "1px solid gray", minHeight: "150px", padding: "5px", backgroundColor: isToday ? "#8dfb94" : "white" }}>
              <strong>
                {day.toLocaleString("default", { weekday: "short" })}<br />
                {day.getDate()}
              </strong>
              {dayEvents.map(event => (
                <div key={event.id} style={{ fontSize: "12px", backgroundColor: "#d1ecf1", marginTop: "5px", padding: "4px", borderRadius: "4px" }}>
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

export default WeekView;