import "./App.css";
import EventHeader from "./components/EventHeader";
import TicketList from "./components/TicketList";
import { tickets } from "./data/tickets";
import type { Concert } from "./types/concert";

const concert: Concert = {
  id: 1,
  title: "Noche de jazz en el Albaicín",
  date: "Sábado 12/12 · 21:30",
  place: "Peña la Platería",
};

function App() {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md">
      <EventHeader key={concert.id} concert={concert} />
      <TicketList tickets={tickets} />
    </div>
  );
}

export default App;
