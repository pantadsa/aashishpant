import { motion } from "@/components/adaptive-motion";
import { GraduationCap, Calendar, Trophy, ExternalLink } from "lucide-react";

const education = [
  {
    degree: "Bachelor’s Degree in Computer Engineering",
    school: "Nepal College of Information and Technology",
    website: "https://www.ncit.edu.np/",
    year: "2082 BS – Present",
    gpa: null,
    status: "Currently Pursuing",
    icon: "🎓",
  },
  {
    degree: "Higher Secondary Education (+2 Science)",
    school: "LRI School (NEB Board)",
    website: "https://lrischool.edu.np/",
    year: "2079–2082 BS",
    gpa: "3.86",
    status: "Completed",
    icon: "🏆",
  },
  {
    degree: "Secondary Education Examination (SEE)",
    school: "Shree Mountain EMB School (NEB Board)",
    website: "https://www.schoolandcollegelistings.com/NP/Dadeldhura/414636562432269/Shree-Mountain-EMB-School",
    year: "2079 BS",
    gpa: "3.70",
    status: "Completed",
    icon: "🏫",
  },
];

const EducationSection = () => (
  <section id="education" className="relative overflow-hidden">
    {/* Accent bg */}
    <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-secondary/30" />

    <div className="section-container relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px flex-1 max-w-[60px] bg-accent" />
          <span className="text-accent text-sm font-medium uppercase tracking-widest">Education</span>
        </div>
        <h2 className="section-title">Academic <span className="gradient-text">Journey</span></h2>
        <p className="section-subtitle">Building a strong foundation</p>

        <div className="academic-timeline grid grid-cols-1 md:grid-cols-3 gap-4">
          {education.map((e, i) => (
            <article key={e.degree} className="glass-card !p-5 flex flex-col gap-3 min-w-0">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="timeline-marker"><GraduationCap size={22} /><span>0{i + 1}</span></span>
                <span className="text-xs font-medium text-accent rounded-full border border-accent/30 px-2 py-1">{e.status}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug tracking-normal text-left">{e.degree}</h3>
              <a href={e.website} target="_blank" rel="noopener noreferrer" className="text-sm leading-relaxed text-accent hover:underline inline-flex items-start gap-1.5">{e.school}<ExternalLink size={14} className="shrink-0 mt-1" aria-hidden="true" /></a>
              <div className="mt-auto pt-3 border-t border-border flex flex-wrap gap-3 text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground"><Calendar size={14} className="text-accent" />{e.year}</span>
                {e.gpa && <span className="flex items-center gap-1.5 font-semibold"><Trophy size={14} className="text-amber-400" />GPA: {e.gpa}</span>}
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default EducationSection;
