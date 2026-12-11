import { useState } from "react";

type CounterProps = {
  room: string;
  capacity: number;
};

function Counter({ room, capacity }: CounterProps) {
  const [people, setPeople] = useState(0);
  const isMin = people <= 0;
  const isMax = people >= capacity;

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-300">
      <h2 className="text-xl font-bold text-slate-900">{room}</h2>
      <div className="text-xs text-fuchsia-900">El maximo es {capacity}</div>
      <p className="mt-3 text-4xl font-bold text-indigo-600">{people}</p>
      <div className="mt-4 flex gap-3">
        {isMin ? "Estas en el minimo, no puedes disminuir" : ""}
        {isMax ? "Estas en el maximo, no puedes aumentar" : ""}
      </div>
      <button
        type="button"
        className={`
          rounded-lg px-4 py-2 m-1 
          ${
            isMax
              ? "bg-green-200 text-black cursor-not-allowed"
              : "bg-green-600 text-white cursor-pointer"
          }`}
        onClick={() => setPeople(people + 1)}
        disabled={people >= capacity}
      >
        Aumentar
      </button>
      <button
        type="button"
        className={`
          rounded-lg px-4 py-2 m-1 
          ${
            isMin
              ? "bg-red-200 text-black cursor-not-allowed"
              : "bg-red-600 text-white cursor-pointer"
          }`}
        onClick={() => setPeople(people - 1)}

        disabled={people <= 0}
      >
        Disminuir
      </button>
    </section>
  );
}

export default Counter;
