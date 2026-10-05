import { about } from "@/data/site";
import TerminalBar from "./TerminalBar";

const tagColors = [
  "border-cyan-soft/35 text-cyan-pale",
  "border-violet-glow/40 text-[#E9E2FF]",
  "border-pink-glow/40 text-[#FFE0EF]",
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1240px] px-6 py-28">
      <div className="flex flex-wrap items-stretch gap-12">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <span className="eyebrow">// 01 — ABOUT</span>
          <h2 className="h2 m-0">Got hooked on AI when software started to <span className="glowtext">understand</span> language.</h2>
        </div>
        <div className="glass min-w-0 flex-[1.4_1_480px] overflow-hidden rounded-3xl">
          <TerminalBar title="~/siddhi/about.md" />
          <div className="flex flex-col gap-4 p-7 text-[1.05rem] text-[#C7CCE0]">
            {about.paragraphs.map((p) => <p key={p.slice(0, 20)} className="m-0">{p}</p>)}
            <div className="mt-1.5 flex flex-wrap gap-2.5 font-mono text-xs">
              {about.tags.map((t, i) => (
                <span key={t} className={`rounded-lg border px-3 py-1.5 ${tagColors[i % 3]}`}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
