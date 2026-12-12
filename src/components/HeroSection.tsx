import { ArrowDownRight, Mail } from "lucide-react";
import profileMobile from "@/assets/aashish-profile-320.webp.asset.json";
import profileDesktop from "@/assets/aashish-profile-600.webp.asset.json";

const mobile = new URL(profileMobile.url, "https://aashishpant.lovable.app").href;
const desktop = new URL(profileDesktop.url, "https://aashishpant.lovable.app").href;

const HeroSection = () => (
  <section id="hero" className="border-b border-border">
    <div className="section-container grid items-center gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16 min-h-[75vh]">
      <div>
        <p className="eyebrow mb-6">Personal portfolio / Kathmandu, Nepal</p>
        <h1 className="text-6xl sm:text-7xl lg:text-8xl leading-[0.95]">Aashish<br />Pant<span className="text-accent">.</span></h1>
        <p className="mt-6 text-lg font-medium">Computer engineering student · Writer</p>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">Amplifying youth voices through technology and digital media.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex items-center gap-3 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">Explore my work <ArrowDownRight size={18} /></a>
          <a href="#contact" className="inline-flex items-center gap-3 rounded-md border border-border px-5 py-3 text-sm font-medium hover:bg-secondary"><Mail size={18} /> Get in touch</a>
        </div>
        <p className="mt-8 text-xs text-muted-foreground"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />Open to opportunities</p>
      </div>
      <figure className="mx-auto w-full max-w-[360px]">
        <img src={desktop} srcSet={mobile + " 320w, " + desktop + " 600w"} sizes="(min-width: 768px) 360px, 90vw" alt="Aashish Pant" width={600} height={800} fetchPriority="high" className="aspect-[3/4] w-full rounded-sm border border-border object-cover" />
        <figcaption className="mt-3 flex justify-between border-t border-border pt-3 text-xs text-muted-foreground"><span>Aashish Pant</span><span>Nepal</span></figcaption>
      </figure>
    </div>
  </section>
);
export default HeroSection;
