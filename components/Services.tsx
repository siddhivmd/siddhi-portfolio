import { services } from "@/data/site";
import Icon, { colorHex } from "./Icons";

const spanClass = { 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4", 6: "md:col-span-6" };

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-[1240px] px-6 pb-28 pt-10">
      <div className="orb left-[40%] top-[30%] h-[360px] w-[360px] bg-[#7C3AED] !opacity-25" />
      <div className="relative mb-10 flex flex-col gap-3">
        <span className="eyebrow">// 02 — SERVICES</span>
        <h2 className="h2 m-0">Build. Deploy. Maintain.</h2>
        <p className="m-0 max-w-[600px] text-muted">Pick a module, or combine a few. Every project ships live and can stay looked-after with a maintenance plan.</p>
      </div>
      <div className="relative grid grid-cols-1 gap-[18px] md:grid-cols-6">
        {services.map((s) => (
          <div key={s.title} className={`glass tilt flex flex-col gap-3 rounded-3xl p-7 ${spanClass[s.span]} ${s.span === 4 && !s.cta ? "min-h-[230px]" : ""}`}>
            {s.cta ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex max-w-[460px] flex-col gap-2">
                  <h3 className="m-0 font-display text-[21px] font-semibold text-white">{s.title}</h3>
                  <p className="m-0 text-muted">{s.description}</p>
                </div>
                <a href="#contact" className="btn-glow rounded-xl px-6 py-3 no-underline">Get a quote</a>
              </div>
            ) : (
              <>
                <Icon name={s.icon} color={colorHex[s.color]} size={s.span === 4 ? 46 : 40} />
                <h3 className={`m-0 font-display font-semibold text-white ${s.span === 4 ? "text-[26px]" : "text-[21px]"}`}>{s.title}</h3>
                <p className="m-0 max-w-[520px] text-muted">{s.description}</p>
                {s.footnote && <span className="mt-auto font-mono text-xs text-dim">{s.footnote}</span>}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
