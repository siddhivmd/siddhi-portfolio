"use client";
import { useState } from "react";
import { projectTypes, site } from "@/data/site";
import Icon from "./Icons";
import TerminalBar from "./TerminalBar";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No Formspree ID yet: open the visitor's email app instead.
    if (!FORMSPREE_ID) {
      const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject: ${data.get("project")}\n\n${data.get("details")}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const label = "flex flex-col gap-1.5 font-mono text-[13px] text-cyan-glow";

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="orb -bottom-28 left-[10%] h-[460px] w-[460px] bg-[#0891B2] !opacity-35" />
      <div className="orb -bottom-14 right-[5%] h-[380px] w-[380px] bg-[#DB2777] !opacity-25" style={{ animationDelay: "-7s" }} />
      <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-6 pb-28 pt-16">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-[18px]">
          <span className="eyebrow">// 06 — CONTACT</span>
          <h2 className="m-0 font-display text-[clamp(2.3rem,4.2vw,3.6rem)] font-bold leading-[1.04] text-white">
            Let&apos;s build something <span className="glowtext">intelligent</span>.
          </h2>
          <p className="m-0 text-muted">Tell me what you want to build or automate. I usually reply within 48 hours.</p>
          <a href={`mailto:${site.email}`} className="font-mono">{site.email}</a>
          <div className="flex gap-3">
            <a href={site.github} aria-label="GitHub" target="_blank" rel="noreferrer" className="glass flex h-[50px] w-[50px] items-center justify-center rounded-[14px] text-white hover:text-white"><Icon name="github" size={22} /></a>
            <a href={site.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" className="glass flex h-[50px] w-[50px] items-center justify-center rounded-[14px] text-white hover:text-white"><Icon name="linkedin" size={22} /></a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass min-w-0 flex-[1.3_1_440px] overflow-hidden rounded-[26px] shadow-[0_0_60px_-20px_#22D3EE]">
          <TerminalBar title="new_project.sh" />
          <div className="flex flex-col gap-[18px] p-7">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-4">
              <label className={label}>&gt; name<input name="name" required className="field" placeholder="Jane Doe" /></label>
              <label className={label}>&gt; email<input name="email" type="email" required className="field" placeholder="you@company.com" /></label>
            </div>
            <label className={label}>&gt; project_type
              <select name="project" className="field">{projectTypes.map((p) => <option key={p}>{p}</option>)}</select>
            </label>
            <label className={label}>&gt; details
              <textarea name="details" rows={5} required className="field resize-y" placeholder="What you want to build, timeline and budget" />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === "sending"} className="btn-glow min-h-[50px] cursor-pointer rounded-2xl border-0 px-7 font-mono text-[15px] disabled:opacity-60">
                {status === "sending" ? "sending..." : "run send_message()"}
              </button>
              <span role="status" className="font-mono text-sm">
                {status === "sent" && <span className="text-emerald-400">Message sent. I&apos;ll reply within 48 hours.</span>}
                {status === "error" && <span className="text-pink-glow">Couldn&apos;t send. Email me directly at {site.email}.</span>}
              </span>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
