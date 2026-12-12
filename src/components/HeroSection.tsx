import { ArrowDownRight, Mail } from "lucide-react";
import profileMobile from "@/assets/aashish-profile-320.webp.asset.json";
import profileDesktop from "@/assets/aashish-profile-600.webp.asset.json";

const mobile = new URL(profileMobile.url, "https://aashishpant.lovable.app").href;
const desktop = new URL(profileDesktop.url, "https://aashishpant.lovable.app").href;

const HeroSection = () => (
  <section id="hero" className="modern-hero">
    <div className="section-container grid items-center gap-12 lg:grid-cols-[1.25fr_0.85fr] min-h-[78vh]">
      <div className="relative z-10">
        <p className="hero-badge"><span className="status-dot" /> Based in Kathmandu, Nepal</p>
        <p className="mt-8 text-lg text-slate-300">Hello, I'm Aashish Pant.</p>
        <h1 className="hero-headline">Engineering.<br/><span>Ideas.</span><br/>Impact.</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">Computer engineering student and writer exploring the intersection of technology, society and public discourse.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="hero-action">Explore my work <ArrowDownRight size={19}/></a>
          <a href="#contact" className="hero-secondary"><Mail size={18}/> Let's connect</a>
        </div>
        <div className="mt-12 flex flex-wrap gap-5 text-xs uppercase tracking-widest text-slate-400"><span>01 / Technology</span><span>02 / Writing</span><span>03 / Society</span></div>
      </div>
      <figure className="hero-portrait">
        <img src={desktop} srcSet={mobile + " 320w, " + desktop + " 600w"} sizes="(min-width: 1024px) 420px, 90vw" alt="Aashish Pant" width={600} height={800} fetchPriority="high" />
        <figcaption><div><strong>Aashish Pant</strong><small>Engineer in the making · Writer</small></div><span>NP / 01</span></figcaption>
      </figure>
    </div>
  </section>
);
export default HeroSection;
