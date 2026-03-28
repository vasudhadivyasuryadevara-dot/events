import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./styles.css";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`http://localhost:5000/events/${id}`);
        if (res.ok) {
          const data = await res.json();
          setEvent(data);
        } else {
          setEvent(null);
        }
      } catch (err) {
        console.error("Error fetching event:", err);
        setEvent(null);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!event) return <h3>Event Not Found</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{event.name}</h2>
      <p><b>Date:</b> {event.date}</p>
      <p><b>Venue:</b> {event.venue}</p>
      <p><b>Description:</b> {event.description}</p>
    </div>
  );
}

export default EventDetails;
