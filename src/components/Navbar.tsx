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
    <header className="portfolio-nav sticky top-0 z-50 border-b border-white/10 bg-[#180d26]/95 backdrop-blur-xl shadow-sm">
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <a href="/#hero" className="flex shrink-0 items-center gap-3" aria-label="Aashish Pant — home">
          <img src="data:image/webp;base64,UklGRnQCAABXRUJQVlA4IGgCAADQDQCdASpAAEAAPsFUn0unpKKhsBIM+PAYCWMA0lWDpPOOsbCGzoSE0vyq3nS/5GGMwcMKg+MSrVD4cjfaaS14WtMPcBlVV95+Tyk6pEofqXY+ZMTh2pEX5bGv3TCkyWkwzQL+sulaYMNVHPcQ0CjOPpp25euvDAD++e8yG76IYmyDu+/OPRRMSwpodz3JVRyb2wss0fEiCfXfQGd1+2HmyI2AkV4JgTM0XxcZhtfg+i1zMx57Ae6h8MkSfZbGUXNUial7F5H0Dhk8UdmhbtTTL2ePJrbx31ytyeiUlfeKL5tKj7HB+zPbvVcHaFbwxPbKesMxd3p98K/Xr2ucEju1CwU8+qlScqdS4VdIhMmgLLZ0eSdjMYAGq5TIdx9+sL9LuZ8/0thYclGcWr+l+SVbCZhZpFoLmEmD09s2AYWVcqdLRw4/V5XTvd/T0ibN4iqEEMT1+JDkU5cC2pxkhclL9igGemWrh5xgmeYvI6KFW2zFWhQPUhL7Pu/OMdsqusYMBH+6f/lADao+YTkza06ceJArenaR/8Lne6v9K0phT4ovS2NY3DtnJ2wOTPcY4hN/JfLFKqu2RQcIrbjZW7nVa8CL5NrvZ57gBilUYcQWNM8Xek9Xn26fKyHjRX3KKYLraF3SnQvw2IzxewvMd/oAWqr+7f5cm4DOypgEYTNg/girHoiNqVqf5xBhVhHXkfkXBhzb8THxVNsH5v6IJqeas9LfnmvSzAjqhSf+O2FEVZk2F7ULKabb5keJHpa1wjnaR0GGT03A7HsnhyqaGNIuCeVXvfiUI/9Yt5ONMmG/ajk3n02AAAAA" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full border border-pink-400/40 object-cover" />
          <span className="text-base font-semibold tracking-tight text-white">Aashish Pant</span>
        </a>
        <div className="hidden items-center gap-5 lg:flex">
          {navLinks.map(l => (
            <a key={l.id} href={`/#${l.id}`} aria-current={active === l.id ? "location" : undefined}
              className={`relative py-6 text-sm font-medium transition-colors ${active === l.id ? "text-pink-300 after:absolute after:bottom-2 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-pink-400" : "text-slate-300 hover:text-white"}`}>
              {l.label}
            </a>
          ))}
        </div>
        <a href="/#contact" className="hidden shrink-0 items-center gap-2 rounded-lg bg-pink-400 px-4 py-2.5 text-sm font-semibold text-[#180d26] transition-colors hover:bg-pink-300 lg:inline-flex">Get in touch <ArrowUpRight size={15} /></a>
        <button type="button" onClick={() => setOpen(o => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white lg:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && <div id="mobile-nav" className="border-t border-white/10 bg-[#180d26] px-5 py-4 lg:hidden">
        {navLinks.map(l => <a key={l.id} href={`/#${l.id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-3 text-sm font-medium ${active === l.id ? "bg-pink-400/10 text-pink-300" : "text-slate-300 hover:bg-white/5"}`}>{l.label}</a>)}
        <a href="/#contact" onClick={() => setOpen(false)} className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-pink-400 px-4 py-3 text-sm font-semibold text-[#180d26]">Get in touch <ArrowUpRight size={15} /></a>
      </div>}
    </header>
  );
};

export default Navbar;
