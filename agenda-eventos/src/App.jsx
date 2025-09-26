// src/App.jsx
import EventForm from "./components/EventForm";
import EventList from "./components/EventList";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📅 Agenda de Eventos</h1>
      <EventForm />
      <EventList />
    </div>
  );
}

export default App;
