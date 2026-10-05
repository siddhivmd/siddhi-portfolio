import { projects, site } from "@/data/site";

const tagColor = ["text-violet-glow", "text-pink-glow", "text-cyan-glow"];

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="bg-gradient-to-b from-space via-deep to-space">
      <div className="mx-auto max-w-[1240px] px-6 py-28">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">// 03 — PROJECTS</span>
            <h2 className="h2 m-0">Missions completed</h2>
          </div>
          <a href={`${site.github}?tab=repositories`} className="font-mono text-sm">view all 30+ repos →</a>
        </div>

        <div className="flex flex-col gap-[22px]">
          {featured && (
            <div className="glass tilt flex flex-wrap items-center gap-8 rounded-[26px] p-8">
              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
                <div className="flex items-center gap-3 font-mono text-[13px]">
                  <span className="text-cyan-glow">01</span>
                  {featured.status && (
                    <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 text-amber-300">{featured.status}</span>
                  )}
                </div>
                <h3 className="m-0 font-display text-[32px] font-bold text-white">{featured.title}</h3>
                <p className="m-0 text-muted">{featured.description}</p>
                <div className="flex flex-wrap gap-2 font-mono text-xs text-cyan-pale">
                  {featured.tech.map((t) => (
                    <span key={t} className="rounded-lg border border-cyan-soft/25 bg-cyan-soft/[0.08] px-2.5 py-1">{t}</span>
                  ))}
                </div>
                <a href={featured.link} className="font-semibold">View on GitHub →</a>
              </div>
              <pre className="m-0 min-w-0 flex-[1_1_340px] overflow-x-auto rounded-2xl border border-cyan-soft/25 bg-[#070912] p-5 font-mono text-[13px] leading-[1.8] text-[#9AA3BF] shadow-[inset_0_0_40px_rgba(103,232,249,.06)]">
<span className="text-pink-glow">POST</span> /v1/moderate{"\n"}
<span className="text-[#6B7493]">{"{"}</span>{"\n"}
{"  "}&quot;label&quot;: <span className="text-amber-300">&quot;harassment&quot;</span>,{"\n"}
{"  "}&quot;confidence&quot;: <span className="text-cyan-glow">0.91</span>,{"\n"}
{"  "}&quot;why&quot;: <span className="text-emerald-200">[&quot;you&apos;re&quot;, &quot;useless&quot;]</span>{"\n"}
<span className="text-[#6B7493]">{"}"}</span>{"\n"}
<span className="text-[#6B7493]">// example output, illustrative</span>
              </pre>
            </div>
          )}

          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[22px]">
            {rest.map((p, i) => (
              <div key={p.title} className="glass tilt flex flex-col gap-3 rounded-3xl p-7">
                <span className={`font-mono text-[13px] ${tagColor[i % 3]}`}>{String(i + 2).padStart(2, "0")} · {p.tag}</span>
                <h3 className="m-0 font-display text-[22px] font-semibold text-white">{p.title}</h3>
                <p className="m-0 text-muted">{p.description}</p>
                <a href={p.link} className="mt-auto font-semibold">View on GitHub →</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
