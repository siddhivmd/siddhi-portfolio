import { blogPosts, site } from "@/data/site";
import Icon, { colorHex } from "./Icons";

export default function Content() {
  const socials = [
    { name: "YouTube", icon: "youtube", color: colorHex.pink, href: site.youtube, text: "Build logs and AI explainers, animated with my character." },
    { name: "Instagram", icon: "instagram", color: colorHex.violet, href: site.instagram, text: "Bite-sized AI tips and behind-the-scenes reels." },
  ];
  return (
    <section id="content" className="mx-auto max-w-[1240px] px-6 pb-28 pt-10">
      <div className="mb-10 flex flex-col gap-3">
        <span className="eyebrow">// 05 — CONTENT</span>
        <h2 className="h2 m-0">Learn along with me</h2>
      </div>
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-6">
        {socials.map((s) => (
          <a key={s.name} href={s.href || "#content"} target={s.href ? "_blank" : undefined} rel="noreferrer"
            className="glass tilt flex min-h-[200px] flex-col gap-3 rounded-3xl p-7 text-ink no-underline hover:text-ink md:col-span-3">
            <Icon name={s.icon} color={s.color} size={48} />
            <h3 className="m-0 font-display text-2xl font-semibold text-white">{s.name}</h3>
            <p className="m-0 text-muted">{s.text}{!s.href && " (coming soon)"}</p>
          </a>
        ))}
        {blogPosts.map((b) => (
          <a key={b.title} href={b.href}
            className="glass tilt flex flex-col gap-2 rounded-[22px] p-6 text-ink no-underline hover:text-ink md:col-span-2">
            <span className="font-mono text-xs" style={{ color: colorHex[b.color] }}>Blog · {b.kind} · soon</span>
            <span className="font-display text-lg font-semibold leading-snug text-white">{b.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
