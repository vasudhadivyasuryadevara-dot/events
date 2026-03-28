import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEvents, updateEvent } from "../services/api";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadEvent();
  }, []);

  const loadEvent = async () => {
    const events = await getEvents();
    const event = events.find((e) => e.id === id);

    if (event) {
      setTitle(event.title);
      setDate(event.date);
      setDescription(event.description);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await updateEvent(id, {
      id,
      title,
      date,
      description,
    });

    navigate("/admin/events");
  };

  return (
    <div className="container">
      <h3>Edit Event</h3>

      <form onSubmit={handleUpdate} className="form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Event Title"
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Event Description"
          required
        />

        <button type="submit">Update Event</button>
      </form>
    </div>
  );
}

export default EditEvent;