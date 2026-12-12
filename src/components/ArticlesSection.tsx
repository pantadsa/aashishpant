import { motion } from "@/components/adaptive-motion";
import { useRef } from "react";
import { ArrowUpRight, Clock, User, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import youthImg from "@/assets/Naya Sandesh Youth Vision Banner.png?w=480;768;1024&format=webp&quality=85&as=srcset";
import genzImg from "@/assets/snap-pro-1774586746942-e1774586782524-750x430.webp?w=480;768;1024&format=webp&quality=85&as=srcset";
import voteImg from "@/assets/article-vote-rebellion.jpg?w=480;768;1024&format=webp&quality=85&as=srcset";
import comingSoonImg from "@/assets/article-coming-soon.jpg?w=480;768;1024&format=webp&quality=85&as=srcset";

import wowImg from "@/assets/Aashish Pant Menspeak Feature.png?w=480;768;1024&format=webp&quality=85&as=srcset";

const articles = [
  {
    title: "Is media scrutiny harsher on women politicians than on their male counterparts?",
    description: "My contribution to WOW Nepal’s Men Speak feature on gender bias in political media coverage and equal standards for leadership.",
    href: "https://wownepal.com.np/is-media-scrutiny-harsher-on-women-politicians-than-on-their-male-counterparts/",
    image: wowImg,
    category: "WOW Nepal",
    readTime: "Mar 24, 2026",
    author: "Aashish Pant (Contributor)",
  },
  {
    title: "१८ वर्षे आँखाबाट मेरो देश, मेरो भविष्य !",
    description:
      "An 18-year-old's perspective on Nepal's future, identity, and the dreams of a new generation stepping into civic life.",
    href: "https://nayasandesh.com/archives/70948",
    image: youthImg,
    category: "Youth",
    readTime: "5 min read",
    author: "Aashish Pant",
  },
  {
    title:
      "प्रदर्शनबाट सत्तासम्म : जेन–जेड पुस्ताले नेपालको राजनीति कसरी पुनःपरिभाषित गर्‍यो?",
    description:
      "How Nepal's Gen-Z generation moved from street protests to political power — redefining the country's political landscape.",
    href: "https://nayasandesh.com/archives/77135",
    image: genzImg,
    category: "Politics",
    readTime: "8 min read",
    author: "Aashish Pant",
  },
  {
    title: "भोटलाई विद्रोह बनाउने जेन्जी पुस्ता : फागुन निर्वाचन निर्णायक",
    description:
      "The Gen-Z generation turning votes into rebellion — why the upcoming Falgun election will be decisive for Nepal.",
    href: "https://simananews.com/archives/9174",
    image: voteImg,
    category: "Society",
    readTime: "6 min read",
    author: "Aashish Pant",
  },
  {
    title: "Coming Soon",
    description: "New insights on politics, youth, and digital society.",
    href: "#",
    image: comingSoonImg,
    category: "Upcoming",
    readTime: "—",
    author: "Aashish Pant",
    placeholder: true,
  },
];

const ArticlesSection = () => {
  const track = useRef<HTMLDivElement>(null);
  const move = (direction: number) => { const el = track.current; if (el) el.scrollBy({ left: direction * ((el.firstElementChild?.getBoundingClientRect().width ?? 300) + 16), behavior: "smooth" }); };
  return (
  <section id="articles" className="relative bg-secondary/30">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px flex-1 max-w-[60px] bg-accent" />
          <span className="text-accent text-sm font-medium uppercase tracking-widest">
            Published Work
          </span>
        </div>
        <h2 className="section-title">
          <span className="gradient-text">Articles</span>
        </h2>
        <p className="section-subtitle">
          Selected pieces published in national media
        </p>

        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs text-muted-foreground">Swipe or scroll to explore more articles</span>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous article"><ChevronLeft size={18} /></Button>
            <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next article"><ChevronRight size={18} /></Button>
          </div>
        </div>
        <div ref={track} tabIndex={0} aria-label="Published articles" className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth">
          {articles.map((a, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group glass-card !p-0 overflow-hidden flex flex-col shrink-0 snap-start w-[85%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
            >
              <div className="relative overflow-hidden h-32 sm:h-36">
                {a.image ? <img
                  src={a.image.split(",").at(-1)?.trim().split(" ")[0]}
                  srcSet={a.image}
                  sizes="(min-width: 1024px) 480px, (min-width: 768px) calc((100vw - 96px) / 2), calc(100vw - 40px)"
                  decoding="async"
                  alt={a.title}
                  loading="lazy"
                  width={1024}
                  height={640}
                  className={`w-full h-full ${(a.category === "WOW Nepal" || a.image === youthImg || a.image === genzImg) ? "object-contain bg-[#eee8df]" : "object-cover group-hover:scale-110"} transition-transform duration-700`}
                /> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-cyan-900 text-4xl font-serif font-bold tracking-widest text-white">WOW</div>}
                {a.category !== "WOW Nepal" && a.image !== youthImg && a.image !== genzImg && <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent opacity-90" />}
                <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-background/80 backdrop-blur border border-accent/30 text-accent">
                  {a.category}
                </span>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                  <span className="flex items-center gap-1.5">
                    <User size={12} /> {a.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} /> {a.readTime}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-foreground leading-snug mb-2 group-hover:text-accent transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3 flex-1 line-clamp-2">
                  {a.description}
                </p>

                {a.placeholder ? (
                  <Button
                    variant="outline"
                    size="sm"
                    disabled
                    className="self-start"
                  >
                    Coming Soon
                  </Button>
                ) : (
                  <Button
                    asChild
                    size="sm"
                    className="self-start gap-1.5 group/btn"
                  >
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read full article: ${a.title}`}
                    >
                      Read More
                      <ArrowUpRight
                        size={14}
                        className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  </Button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
  );
};

export default ArticlesSection;
