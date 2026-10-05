import { journey } from "@/data/site";
import { colorHex } from "./Icons";

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-[1240px] px-6 py-28">
      <div className="mb-12 flex flex-col gap-3">
        <span className="eyebrow">// 04 — AI JOURNEY</span>
        <h2 className="h2 m-0">Level up log</h2>
      </div>
      <div className="relative">
        <div className="absolute left-0 right-0 top-[11px] hidden h-0.5 bg-gradient-to-r from-cyan-glow via-violet-glow to-pink-glow shadow-[0_0_14px_#22D3EE] sm:block" />
        <div className="relative grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[22px]">
          {journey.map((j) => {
            const c = colorHex[j.color];
            const current = "current" in j && j.current;
            return (
              <div key={j.title} className="flex flex-col gap-3.5">
                <span
                  className={`h-6 w-6 rounded-full ${current ? "pulse" : ""}`}
                  style={current
                    ? { background: c, boxShadow: `0 0 22px ${c}` }
                    : { background: "#05060B", border: `3px solid ${c}`, boxShadow: `0 0 16px ${c}` }}
                />
                <div className="glass rounded-[18px] p-5" style={current ? { borderColor: "rgba(103,232,249,.4)" } : undefined}>
                  <div className="font-mono text-xs uppercase" style={{ color: c }}>{j.level}</div>
                  <h3 className="my-1.5 font-display text-lg font-semibold text-white">{j.title}</h3>
                  <p className="m-0 text-[15px] text-muted">{j.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
