import { team } from "@/lib/data";

export default function TeamPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
      <div className="max-w-xl">
        <div className="text-[var(--primary)] text-xs tracking-[2px] font-medium">OUR EXPERTS</div>
        <h1 className="section-title tracking-[-1.1px] mt-2">Compassionate specialists who truly care.</h1>
        <p className="mt-2 text-sm text-[var(--text-light)]">Our multidisciplinary team of 12+ clinicians includes speech-language pathologists, occupational therapists, behavior analysts, audiologists, physiotherapists, and developmental specialists — all dedicated to children.</p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {team.map((member, idx) => (
          <div key={idx} className="group bg-[var(--card)] rounded-3xl overflow-hidden border border-[var(--border)]">
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500" 
              />
            </div>
            <div className="p-6">
              <div className="font-semibold text-xl tracking-tight">{member.name}</div>
              <div className="text-[var(--primary)] text-sm mt-0.5">{member.role}</div>
              <div className="text-xs text-[var(--text-light)] mt-px">{member.credentials}</div>

              <p className="mt-4 text-[14px] leading-relaxed text-[var(--text)]">{member.bio}</p>

              <div className="flex flex-wrap gap-1.5 mt-5">
                {member.specialties.map((s, i) => (
                  <span key={i} className="px-3 py-px rounded-full text-xs bg-[var(--bg-alt)] text-[var(--primary)]">{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-[var(--text-light)] mt-10">Our team is continuously trained in the latest evidence-based pediatric therapy techniques.</p>
    </div>
  );
}
