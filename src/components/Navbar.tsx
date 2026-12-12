import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Projects", id: "projects" },
  { label: "Clubs", id: "clubs" },
  { label: "Writing", id: "articles" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const update = () => {
      const sections = [...navLinks.map(l => l.id), "contact"]
        .map(id => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));
      const current = sections.filter(el => el.getBoundingClientRect().top <= 120).pop();
      if (current) setActive(current.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1424]/95 backdrop-blur-xl shadow-sm">
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <a href="/#hero" className="flex shrink-0 items-center gap-3" aria-label="Aashish Pant — home">
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-xl border border-sky-400/40 bg-sky-400/10 text-sm font-bold tracking-tight text-sky-300">AP</span>
          <span className="text-base font-semibold tracking-tight text-white">Aashish Pant</span>
        </a>
        <div className="hidden items-center gap-5 lg:flex">
          {navLinks.map(l => (
            <a key={l.id} href={`/#${l.id}`} aria-current={active === l.id ? "location" : undefined}
              className={`relative py-6 text-sm font-medium transition-colors ${active === l.id ? "text-sky-300 after:absolute after:bottom-2 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-sky-400" : "text-slate-300 hover:text-white"}`}>
              {l.label}
            </a>
          ))}
        </div>
        <a href="/#contact" className="hidden shrink-0 items-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 lg:inline-flex">Get in touch <ArrowUpRight size={15} /></a>
        <button type="button" onClick={() => setOpen(o => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white lg:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && <div id="mobile-nav" className="border-t border-white/10 bg-[#0b1424] px-5 py-4 lg:hidden">
        {navLinks.map(l => <a key={l.id} href={`/#${l.id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-3 text-sm font-medium ${active === l.id ? "bg-sky-400/10 text-sky-300" : "text-slate-300 hover:bg-white/5"}`}>{l.label}</a>)}
        <a href="/#contact" onClick={() => setOpen(false)} className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-3 text-sm font-semibold text-slate-950">Get in touch <ArrowUpRight size={15} /></a>
      </div>}
    </header>
  );
};

export default Navbar;
