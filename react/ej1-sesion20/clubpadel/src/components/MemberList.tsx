import type { Member } from "../types/member";
import MemberCard from "./MemberCard";

type MemberListProps = {
  members: Member[];
};

function MemberList({ members }: MemberListProps) {
  if (members.length === 0) {
    return <p className="text-slate-500"> No hay miembros en el club</p>;
  }

  return (
    <section className="">
      {members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </section>
  );
}

export default MemberList;
