import { skills } from "@/data/site";

export default function Marquee() {
  const row = [...skills, ...skills];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-cyan-soft/[0.04] py-[18px]" aria-label="Skills">
      <div className="marquee whitespace-nowrap font-mono text-[15px] uppercase text-[#9AA3BF]">
        {row.map((s, idx) => (
          <span key={idx} className="flex gap-12">
            <span>{s}</span><span className="text-cyan-glow" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
