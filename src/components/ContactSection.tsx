import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

const socials = [
  ["LinkedIn", "https://www.linkedin.com/in/aashishpant"],
  ["Facebook", "https://facebook.com/aashish.pant.02/"],
  ["Instagram", "https://instagram.com/officialaashishpant"],
];

const ContactSection = () => (
  <section id="contact" className="border-t border-border">
    <div className="section-container grid gap-10 md:grid-cols-2">
      <div>
        <p className="eyebrow">Get in touch</p>
        <h2 className="mt-4 text-5xl md:text-6xl">Let's connect<span className="text-accent">.</span></h2>
        <p className="section-lede">For collaborations, conversations and opportunities, feel free to reach out.</p>
        <a href="mailto:pantaashish2076@gmail.com" className="mt-7 inline-flex items-center gap-3 rounded-md bg-primary px-5 py-3 text-primary-foreground">Send an email <ArrowUpRight size={18} /></a>
      </div>
      <div className="space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8">
        <a className="flex items-center gap-3 break-all hover:text-accent" href="mailto:pantaashish2076@gmail.com"><Mail size={18} className="shrink-0" />pantaashish2076@gmail.com</a>
        <a className="flex items-center gap-3 hover:text-accent" href="tel:+9779841699162"><Phone size={18} />+977 9841699162</a>
        <p className="flex items-center gap-3"><MapPin size={18} />Balkumari, Kathmandu</p>
        <div className="flex flex-wrap gap-4 border-t border-border pt-5">
          {socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm hover:text-accent">{label}<ArrowUpRight size={14} /></a>)}
        </div>
      </div>
    </div>
  </section>
);
export default ContactSection;
