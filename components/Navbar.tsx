import { site } from "@/data/site";

const links = [
  ["About", "#about"], ["Services", "#services"], ["Projects", "#projects"],
  ["Journey", "#journey"], ["Content", "#content"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-space/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <a href="#top" className="flex items-center gap-3 text-white no-underline hover:text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border-[1.5px] border-cyan-glow font-mono font-semibold text-cyan-glow shadow-[0_0_18px_#22D3EE]">sd</span>
          <span className="font-display text-[19px] font-bold tracking-wide">
            {site.brand}<span className="text-cyan-glow">{site.brandSuffix}</span>
          </span>
        </a>
        <div className="flex flex-wrap items-center gap-5 text-[15px]">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="navlink hidden py-2 md:inline">{label}</a>
          ))}
          <a href="#contact" className="btn-glow rounded-full px-5 py-2.5 no-underline">Hire me</a>
        </div>
      </nav>
    </header>
  );
}
