import { ArrowDownRight, Mail } from "lucide-react";
import profileMobile from "@/assets/aashish-profile-320.webp.asset.json";
import profileDesktop from "@/assets/aashish-profile-600.webp.asset.json";

const mobile = new URL(profileMobile.url, "https://aashishpant.lovable.app").href;
const desktop = new URL(profileDesktop.url, "https://aashishpant.lovable.app").href;

const HeroSection = () => (
  <section id="hero" className="cinematic-hero relative isolate overflow-hidden bg-[#10091d] text-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{background:"radial-gradient(ellipse at 5% 5%, #701d50 0%, transparent 38%), radial-gradient(ellipse at 75% 0%, #42135d 0%, transparent 45%), radial-gradient(ellipse at 100% 100%, #37122f 0%, transparent 40%)"}} />
    <div aria-hidden="true" className="aurora-field"><i/><i/><i/></div>
    <div aria-hidden="true" className="star-field">{Array.from({length:24},(_,i)=><span key={i} style={{left:`${(i*37+11)%100}%`,top:`${(i*23+7)%100}%`,animationDelay:`${i*.31}s`}} />)}</div>
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:py-20">
      <div className="relative z-10 order-2 md:order-1">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-pink-300"><span className="h-2 w-2 rounded-full bg-pink-500"/> Kathmandu, Nepal</p>
        <p className="mb-2 text-lg font-medium text-white/80">Hello, I’m</p>
        <h1 className="cinematic-name !text-white text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Aashish<br/><span className="cinematic-gradient text-pink-300">Pant.</span></h1>
        <p className="mt-5 max-w-lg text-lg font-semibold text-white">Computer engineering student &amp; writer.</p>
        <p className="mt-2 max-w-md text-base leading-relaxed text-slate-300">Passionate about technology, meaningful conversations and empowering young voices.</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs text-pink-100/90"><span className="hero-topic">Technology</span><span className="hero-topic">Writing</span><span className="hero-topic">Youth voices</span></div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-[#b52d70] px-6 py-3 text-sm font-bold text-white hover:bg-[#ce3e85]">Explore my work <ArrowDownRight size={18}/></a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"><Mail size={17}/> Let's connect</a>
        </div>
      </div>
      <figure className="cinematic-portrait relative order-1 md:order-2 mx-auto w-full max-w-[280px] md:max-w-[420px]">
        <div aria-hidden="true" className="absolute inset-8 rounded-full bg-fuchsia-500/20 blur-3xl"/>
        <div className="relative mx-auto aspect-square w-[85%] overflow-hidden rounded-full border border-pink-300/30 bg-[#25112e] shadow-2xl">
          <img src={desktop} srcSet={mobile + " 320w, " + desktop + " 600w"} sizes="(min-width: 768px) 360px, 280px" alt="Aashish Pant" width={600} height={800} fetchPriority="high" className="h-full w-full object-cover object-center"/>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-0 h-24 w-full -rotate-12 rounded-[50%] border-b-2 border-pink-500/70"/>
        <span aria-hidden="true" className="absolute right-0 top-12 h-3 w-3 rounded-full bg-pink-500/70"/>
        <div className="portrait-label"><span>01 / PERSONAL PORTFOLIO</span><strong>Technology × Society</strong></div>
        <span aria-hidden="true" className="absolute bottom-16 left-0 h-2 w-2 rounded-full bg-pink-500"/>
      </figure>
    </div>
  </section>
);
export default HeroSection;
