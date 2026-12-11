import type { Concert } from "../types/concert";

type EventHeaderProps = {
  concert: Concert;
};
function EventHeader({ concert }: EventHeaderProps) {
  return (
    <article className="bg-slate-900 text-white p-4 rounded-xl">
      <h1 className="text-xl font-bold">{concert.title}</h1>
      <h3 className="text-slate-300 text-sm mt-1">
        {concert.date} · {concert.place}
      </h3>
    </article>
  );
}

export default EventHeader;
