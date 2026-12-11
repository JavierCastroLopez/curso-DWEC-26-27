import type { Ticket } from "../types/ticket";
import TicketInfo from "./TicketInfo";

type TicketProps = {
  tickets: Ticket[];
};
function TicketList({ tickets }: TicketProps) {
  if (tickets.length === 0) {
    return <p>No hay ticket disponibles</p>;
  }
  return (
    <section>
      {tickets.map((ticket) => (
        <TicketInfo key={ticket.id} ticket={ticket} />
      ))}
    </section>
  );
}

export default TicketList;
