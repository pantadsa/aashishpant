import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import PoliticalViewSection from "@/components/PoliticalViewSection";
import ArticlesSection from "@/components/ArticlesSection";
import CareerObjectiveSection from "@/components/CareerObjectiveSection";
import LanguagesInterestsSection from "@/components/LanguagesInterestsSection";
import ContactSection from "@/components/ContactSection";

const clubs = [
  { name: "Computer Engineering Innovation & Tech Club (CITC)", role: "Marketing & Outreach", dates: "Dec 2026 – Present", url: "https://citc.ncit.edu.np/", initials: "CITC", label: "Club website" },
  { name: "Nepal Tek Community (NTK)", role: "Public Relations Lead", dates: "Sep 2026 – Present", url: "https://tekcommunity.ncit.edu.np/", initials: "NTK", label: "Club website" },
  { name: "Youth Red Cross – LRI School", role: "Secretary", dates: "Sep 2024 – Apr 2025", url: "https://lrischool.edu.np/", initials: "YRC", label: "School website" },
  { name: "Interact Club of LRI", role: "Member", dates: "2023 – 2025", url: "https://rotary3292news.com/interact-club-details-2020-21/", initials: "IC", label: "Rotary club directory" },
];

const Index = () => (
  <>
    <HeroSection />
    <AboutSection />
    <EducationSection />
    <SkillsSection />
    <ProjectsSection />
    <ExperienceSection />
    <section id="clubs" className="py-20">
      <div className="section-container">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Clubs &amp; Leadership</h2>
        <div className="grid gap-4">
          {clubs.map(club => (
            <a key={club.name} href={club.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 md:gap-6 rounded-2xl border border-border bg-card p-5 md:p-7 transition hover:border-blue-400 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400">
              <span aria-hidden="true" className="flex h-14 w-14 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 font-bold text-sm">{club.initials}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-semibold">{club.name}</h3>
                <p className="mt-1 text-blue-400 font-medium">{club.role}</p>
                <p className="mt-1 text-sm text-muted-foreground">{club.dates}</p>
              </div>
              <span className="shrink-0 text-blue-400" aria-label={club.label} title={club.label}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
    <PoliticalViewSection />
    <ArticlesSection />
    <section id="career-objective"><CareerObjectiveSection /></section>
    <section id="languages-interests"><LanguagesInterestsSection /></section>
    <ContactSection />
  </>
);

export default Index;
