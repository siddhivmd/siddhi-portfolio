export default function TerminalBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 px-[18px] py-3.5 font-mono text-[13px] text-dim">
      <span className="h-[11px] w-[11px] rounded-full bg-pink-glow" />
      <span className="h-[11px] w-[11px] rounded-full bg-amber-400" />
      <span className="h-[11px] w-[11px] rounded-full bg-emerald-400" />
      <span className="ml-2.5">{title}</span>
    </div>
  );
}
