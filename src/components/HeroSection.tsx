import { ArrowDownRight, Mail } from "lucide-react";
import profileMobile from "@/assets/aashish-profile-320.webp.asset.json";
import profileDesktop from "@/assets/aashish-profile-600.webp.asset.json";

const mobile = new URL(profileMobile.url, "https://aashishpant.lovable.app").href;
const desktop = new URL(profileDesktop.url, "https://aashishpant.lovable.app").href;

const HeroSection = () => (
<section id="hero" className="editorial-hero">
 <div className="editorial-shell">
  <div className="editorial-masthead"><span>PERSONAL PORTFOLIO / AASHISH PANT</span><span>KATHMANDU, NEPAL</span></div>
  <div className="editorial-composition">
   <div className="editorial-intro">
    <p className="editorial-kicker"><i/> Hello, I’m</p>
    <h1>Aashish<br/><em>Pant.</em></h1>
    <p className="editorial-role">Computer engineering student &amp; writer.</p>
    <p className="editorial-description">Passionate about technology, meaningful conversations and empowering young voices.</p>
    <div className="editorial-actions"><a href="#projects">Explore my work <ArrowDownRight size={20}/></a><a href="#contact"><Mail size={17}/> Let's connect</a></div>
   </div>
   <figure className="editorial-photo"><div className="editorial-photo-frame"><img src={desktop} srcSet={mobile+" 320w, "+desktop+" 600w"} sizes="(min-width:768px) 460px, 280px" alt="Aashish Pant" width={600} height={800} fetchPriority="high"/></div><figcaption><span>01 / PERSONAL PORTRAIT</span><span>Technology × Society</span></figcaption></figure>
  </div>
  <div className="editorial-bottom"><span>Technology <b>✳</b> Writing <b>✳</b> Youth voices</span><a href="#about">Discover more <ArrowDownRight size={18}/></a></div>
 </div>
</section>
);
export default HeroSection;
