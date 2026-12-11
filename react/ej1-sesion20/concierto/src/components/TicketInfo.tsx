import type { Ticket } from "../types/ticket";
import PriceTag from "./PriceTag";

type TicketInfoProps = {
  ticket: Ticket;
};

function TicketInfo({ ticket }: TicketInfoProps) {
  return (
    <article className="flex items-center justify-between p-3 bg-slate-100 rounded-lg mb-2">
      <h2 className="font-semibold">{ticket.name}</h2>
      <h3 className={ticket.left == 0 ? "text-red-600 text-sm" : "text-slate-500 text-sm"}>
        {ticket.left == 0 ? "Agotadas" : "Quedan " + ticket.left}
      </h3>
      <PriceTag price={ticket.price} />
    </article>
  );
}

export default TicketInfo;
