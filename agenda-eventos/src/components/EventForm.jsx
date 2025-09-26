// src/components/EventForm.jsx
import { useState } from "react";
import { ref, push } from "firebase/database";
import { db } from "../firebase";

function EventForm() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !date || !time) return alert("Completa todos los campos");

    try {
      await push(ref(db, "events"), { title, date, time });

      // 🔔 Notificación inmediata
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("✅ Evento creado", {
          body: `${title} el ${date} a las ${time}`,
        });
      }

      setTitle("");
      setDate("");
      setTime("");
    } catch (error) {
      console.error("Error al agregar evento:", error);
    }
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título del evento"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default EventForm;
