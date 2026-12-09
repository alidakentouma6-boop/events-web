import { useState } from "react";
import { useNavigate } from "react-router";
import { createEvent } from "../services/api.js";

export default function EventForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await createEvent({ title, date });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>New event</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Title" value={title}
        onChange={e => setTitle(e.target.value)} />
      <input type="date" value={date}
        onChange={e => setDate(e.target.value)} />
      <button>Save</button>
    </form>
  );
}