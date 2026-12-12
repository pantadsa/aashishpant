import { ArrowDownRight, Mail } from "lucide-react";
import profileMobile from "@/assets/aashish-profile-320.webp.asset.json";
import profileDesktop from "@/assets/aashish-profile-600.webp.asset.json";

const mobile = new URL(profileMobile.url, "https://aashishpant.lovable.app").href;
const desktop = new URL(profileDesktop.url, "https://aashishpant.lovable.app").href;

const HeroSection = () => (
  <section id="hero" className="relative isolate overflow-hidden bg-[#121212] text-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{background:"radial-gradient(ellipse at 5% 5%, #392416 0%, transparent 38%), radial-gradient(ellipse at 75% 0%, #202020 0%, transparent 45%), radial-gradient(ellipse at 100% 100%, #211a15 0%, transparent 40%)"}} />
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:py-20">
      <div className="relative z-10 order-2 md:order-1">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400"><span className="h-2 w-2 rounded-full bg-orange-500"/> Kathmandu, Nepal</p>
        <p className="mb-2 text-lg font-medium text-white/80">Hello, I’m</p>
        <h1 className="!text-white text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Aashish<br/><span className="text-orange-400">Pant.</span></h1>
        <p className="mt-5 max-w-lg text-lg font-semibold text-white">Computer engineering student &amp; writer.</p>
        <p className="mt-2 max-w-md text-base leading-relaxed text-slate-300">Passionate about technology, meaningful conversations and empowering young voices.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-[#ea690b] px-6 py-3 text-sm font-bold text-white hover:bg-[#c85408]">Explore my work <ArrowDownRight size={18}/></a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"><Mail size={17}/> Let's connect</a>
        </div>
      </div>
      <figure className="relative order-1 md:order-2 mx-auto w-full max-w-[280px] md:max-w-[420px]">
        <div aria-hidden="true" className="absolute inset-8 rounded-full bg-orange-500/10 blur-3xl"/>
        <div className="relative mx-auto aspect-square w-[85%] overflow-hidden rounded-full border border-orange-400/30 bg-[#242424] shadow-2xl">
          <img src={desktop} srcSet={mobile + " 320w, " + desktop + " 600w"} sizes="(min-width: 768px) 360px, 280px" alt="Aashish Pant" width={600} height={800} fetchPriority="high" className="h-full w-full object-cover object-center"/>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-0 h-24 w-full -rotate-12 rounded-[50%] border-b-2 border-orange-500/70"/>
        <span aria-hidden="true" className="absolute right-0 top-12 h-3 w-3 rounded-full bg-orange-500/70"/>
        <span aria-hidden="true" className="absolute bottom-16 left-0 h-2 w-2 rounded-full bg-orange-500"/>
      </figure>
    </div>
  </section>
);
export default HeroSection;
