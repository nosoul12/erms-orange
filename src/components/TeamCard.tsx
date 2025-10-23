"use client";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
}

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center overflow-hidden">
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-1">
          {member.name}
        </h3>
        <p className="text-orange-600 font-medium text-sm mb-3">
          {member.role}
        </p>
        <p className="text-gray-600 text-sm leading-relaxed">
          {member.description}
        </p>
      </div>
    </div>
  );
}
