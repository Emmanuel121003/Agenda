// src/components/EventList.jsx
import { useEffect, useState } from "react";
import { ref, onValue, remove } from "firebase/database";
import { db } from "../firebase";

function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const eventsRef = ref(db, "events");
    const unsubscribe = onValue(eventsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const parsedEvents = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        setEvents(parsedEvents);
      } else {
        setEvents([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    await remove(ref(db, `events/${id}`));
  };

  // 🔔 Pedir permisos de notificaciones
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  // 🔔 Revisar cada minuto si hay eventos próximos
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      events.forEach((event) => {
        const eventDateTime = new Date(`${event.date}T${event.time}`);
        const diff = (eventDateTime - now) / 1000 / 60; // en minutos

        if (diff > 0 && diff < 6) {
          if (Notification.permission === "granted") {
            new Notification("⏰ Recordatorio de evento", {
              body: `${event.title} a las ${event.time}`,
            });
          }
        }
      });
    }, 60000); // cada minuto

    return () => clearInterval(interval);
  }, [events]);

  return (
    <div className="event-list">
      <h2>Eventos programados</h2>
      {events.length === 0 ? (
        <p>No hay eventos todavía</p>
      ) : (
        <ul>
          {events.map((event) => (
            <li key={event.id} className="event-item">
              <div>
                <strong>{event.title}</strong> <br />
                📅 {event.date} 🕒 {event.time}
              </div>
              <button onClick={() => handleDelete(event.id)}>Eliminar</button>
              
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EventList;
