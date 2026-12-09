import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { getEvent, updateEvent } from "../services/api.js";

export default function EventEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getEvent(id)
      .then(e => { setTitle(e.title); setDate(e.date.slice(0, 10)); })
      .catch(e => setError(e.message));
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await updateEvent(id, { title, date });
      navigate("/events/" + id);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit event</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Title" value={title}
        onChange={e => setTitle(e.target.value)} />
      <input type="date" value={date}
        onChange={e => setDate(e.target.value)} />
      <button>Save</button>
    </form>
  );
}