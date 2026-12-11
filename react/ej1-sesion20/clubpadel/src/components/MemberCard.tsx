import type { Member } from "../types/member";
import CreateAvatar from "./CreateAvatar";

type MemberCardProps = {
  member: Member;
};

function MemberCard({ member }: MemberCardProps) {
  return (
    <article className="max-w-lg mx-auto border-2 border-dashed border-purple-700 rounded-xl bg-white p-6 shadow-sm">
      <div className="flex flex-col items-start gap-4">
        <div className="flex items-start gap-4">
          <div className="relative flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-700 border-2 border-indigo-200">
              {<CreateAvatar key={member.id} name={member.name} />}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-xl font-bold text-slate-900">{member.name}</h1>
            <p className="text-sm text-slate-500">
              Nivel {member.level} · Pista {member.court}
            </p>
            {member.paid ? (
              <span className="mt-1 inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                Al día
              </span>
            ) : (
              <span className="mt-1 inline-block bg-red-100 text-red-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                Sin pagar
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between gap-6 w-full">
          <div className="flex-1 text-center">
            <span className="block text-sm text-slate-500">
              Partidos jugados
            </span>
            <span className="block text-2xl font-bold text-indigo-700">
              {member.matches}
            </span>
          </div>
          <div className="flex-1 text-center border-l border-slate-200 pl-6">
            <span className="block text-sm text-slate-500">Socia desde</span>
            <span className="block text-2xl font-bold text-indigo-700">
              {member.since}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default MemberCard;
