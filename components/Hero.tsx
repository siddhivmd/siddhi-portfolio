"use client";
import { useEffect, useState } from "react";
import { hero, site } from "@/data/site";
import Character from "./Character";

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % hero.rotatingWords.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative min-h-[760px] overflow-hidden">
      <div className="orb -left-28 -top-20 h-[420px] w-[420px] bg-[#7C3AED]" />
      <div className="orb -right-24 top-28 h-[380px] w-[380px] bg-[#0891B2]" style={{ animationDelay: "-5s" }} />
      <div className="gridfloor" />
      <div className="scan" />

      <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-center gap-10 px-6 pb-28 pt-20">
        <div className="flex min-w-0 flex-[1_1_540px] flex-col gap-6">
          {site.available && (
            <div className="glass flex items-center gap-2.5 self-start rounded-full px-4 py-2 font-mono text-[13px] text-cyan-pale">
              <span className="pulse h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34D399]" />
              system.status = &quot;open for freelance&quot;
            </div>
          )}
          <h1 className="m-0 font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
            I engineer<br />
            <span key={i} className="glowtext wordswap">{hero.rotatingWords[i]}</span>
            <span className="typecursor" /><br />
            that work for you.
          </h1>
          <p className="m-0 max-w-[560px] text-lg text-muted">{hero.subheadline}</p>
          <div className="flex flex-wrap gap-3.5">
            <a href="#projects" className="btn-glow rounded-2xl px-7 py-4 no-underline">Explore my work</a>
            <a href="#contact" className="glass rounded-2xl px-7 py-4 font-semibold text-white no-underline hover:text-white">Start a project →</a>
          </div>
          <div className="mt-2 grid max-w-[520px] grid-cols-3 gap-3.5">
            {hero.stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-4 py-3.5">
                <div className="font-display text-[26px] font-bold text-white">{s.value}</div>
                <div className="text-[13px] text-[#9AA3BF]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_400px] justify-center">
          <div className="relative w-full max-w-[440px]">
            <span className="chip left-[-6px] top-10">&lt;/&gt; python</span>
            <span className="chip right-[-10px] top-[150px] !border-violet-glow/60" style={{ animationDelay: "-1.5s" }}>LLM.generate()</span>
            <span className="chip bottom-[150px] left-[-20px] !border-pink-glow/60" style={{ animationDelay: "-3s" }}>accuracy: 0.94</span>
            <div className="glass floaty absolute right-8 top-[-6px] z-10 rounded-[16px_16px_4px_16px] px-4 py-2.5 font-mono text-sm text-white" style={{ animationDelay: "-2s" }}>
              {hero.speechBubble}
            </div>
            <Character />
          </div>
        </div>
      </div>
    </section>
  );
}
