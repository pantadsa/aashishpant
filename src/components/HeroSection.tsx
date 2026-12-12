import { ArrowDownRight, Mail } from "lucide-react";
import profileMobile from "@/assets/aashish-profile-320.webp.asset.json";
import profileDesktop from "@/assets/aashish-profile-600.webp.asset.json";

const mobile = new URL(profileMobile.url, "https://aashishpant.lovable.app").href;
const desktop = new URL(profileDesktop.url, "https://aashishpant.lovable.app").href;

const HeroSection = () => (
  <section id="hero" className="modern-hero">
    <div className="section-container grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] min-h-0 !py-10 md:!py-16">
      <div className="relative z-10 hero-intro">
        <p className="hero-badge"><span className="status-dot" /> Based in Kathmandu, Nepal</p>
        <p className="mt-5 text-sm uppercase tracking-widest text-slate-300">Hello, I’m</p>
        <h1 className="hero-headline hero-name">Aashish <span>Pant.</span></h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-300">Computer engineering student &amp; writer. Passionate about technology, meaningful conversations and empowering young voices.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="hero-action">Explore my work <ArrowDownRight size={19}/></a>
          <a href="#contact" className="hero-secondary"><Mail size={18}/> Let's connect</a>
        </div>
        <div className="mt-6 flex flex-wrap gap-5 text-xs uppercase tracking-widest text-slate-400"><span>Technology</span><span>Writing</span><span>Society</span></div>
      </div>
      <figure className="hero-portrait">
        <img src={desktop} srcSet={mobile + " 320w, " + desktop + " 600w"} sizes="(min-width: 768px) 340px, 260px" alt="Aashish Pant" width={600} height={800} fetchPriority="high" />
        <figcaption><div><small>NEPAL · TECHNOLOGY &amp; SOCIETY</small></div></figcaption>
      </figure>
    </div>
  </section>
);
export default HeroSection;
