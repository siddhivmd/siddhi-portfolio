import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-6 py-6 text-sm text-dim">
        <span>© {new Date().getFullYear()} {site.name} · Next.js · Tailwind · Vercel</span>
        <span className="font-mono">powered by curiosity and chai</span>
      </div>
    </footer>
  );
}
