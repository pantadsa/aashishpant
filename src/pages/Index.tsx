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
  { name: "Computer Engineering Innovation & Tech Club (CITC)", role: "Marketing & Outreach", dates: "Dec 2026 – Present", url: "https://citc.ncit.edu.np/", logo: "data:image/webp;base64,UklGRhABAABXRUJQVlA4IAQBAABwCACdASpQACMAPt1oqE+opiOiLNK44RAbiWYAwf/ai4C2cO2zsA1SITdqaGivGUBTBAooEKRJM7IHz3WuF5bVKtaV3iXyl2OqsWkAAP7qMPhcXxCf6XB0s93XZJ9uOG8VpX9LvcojMA1EvueFclrA5Ac/BwXTlv9Pmv48pPCVeIWrHhRraht6LYjLvqd8PU3zCjT3ouU+gHHH1JZBg1EKyXcS/d73G67+eVY5joRd/iueiaAcUenAMca24XKMcjIbKyklEWHuSrtEnrhx6TIjjRCqkLXvkQo+OaR8TvZKityFZ5DHaGlS18SNZRI6umH9Oii2M5uwFqKn+21n27YqPgAAAA==", label: "Club website" },
  { name: "Nepal Tek Community (NTK)", role: "Public Relations Lead", dates: "Sep 2026 – Present", url: "https://tekcommunity.ncit.edu.np/", logo: "data:image/webp;base64,UklGRjACAABXRUJQVlA4ICQCAADwDACdASpQAFAAPt1sqlEopiOipnmaaRAbiUAPG8Ru8DtLegDbAc8z58e+Ab0K+OzAOx2MmVRN0rEflyW7yeIlapcEZ0+vLCkLO4AbhXT/WshAPprhtwn2T2sfEqFScEQKrkaOP0UfE17CHAG/MrgAAP72UnjwBV96i3vcIHCuxpm72IQ2aKHqWpZ7iCYO7KR2lyvF0sCmsiX19gF6u+MXTFEKXJvDh2jt//UwacM/KH9dAcn/b1BEd9OARSJAFkyWCL+MuFI5kn52Zmi75dBqMQGRrOeFu6nAcvUQmxnKboIfgYusNC+QZmjCEfWdhsmFoF2qkia9C/7y/RjDDnZc3p5d6C/0UjIpuh3OciJig+4Qyv4+8oT+LsHCT4+C/mifuZzXkr+0zejUfX9dJv0sTV8RhGNoXIWyZNPXOTWnjPnq+gKk89siHTkKfeIOfnAX9FDR9B9tlOBvBjWHxnByuE8+6AOadvVG/7NBDRk1e7+9I7z9+amaVcRYkYoOKT7ni/NBJlw1vxdHtu7noGu3gTrgp2/N/Bt+/KCErx9IKeUpSMV5US/iBLkVNyTxe1AQpgvB7m+s3imnYhl/d2xb8ohHTj/14Ot+IVmZ9e1QjdEsjb58wc6ts4xjlWbVssZPQwKs8pdGhP9jsIRtk524f50GZrJRSRaYETvGnAqRRHNhq4uk5u7y/XGXYgPzGWBZSI7iQmkUFmWjewswqoAAAAAAAA==", label: "Club website" },
  { name: "Youth Red Cross – LRI School", role: "Secretary", dates: "Sep 2024 – Apr 2025", url: "https://lrischool.edu.np/", logo: "data:image/webp;base64,UklGRigBAABXRUJQVlA4IBwBAABQCACdASpQAD0APt1sq08opqQiLNYIqRAbiUAaWbG3vVhnfAHS4As2AFUc+YMHraGpfZYAKpLI6ooLyMWd7YGZp3jkqsq38L1LxsAA/vX3jhtX1l+d4XI60z5O/pB7pq6H9CcRkpy/3bwlmYcvUIsK036cq80ql9IdvWHX/vAFuFjXL/Jl3u/g3/566W/aBplPvR7gJgdBX4SOmucFKOHnd34eTGbn73rcaN/V9Kb8/keKCQBTc5SnOFFZXxGMJfkXTGWJ1nf65gR+H114X9tl7mXYLku5UuGj1bPtbfxcJrobr7P/r6B/O2Thjs2IWQI7owAlXgzTGkVbZ93viKOjGEgOxKnePPdaYExOWp9EGaYVeHX5SUF6iHwAAA==", label: "School website" },
  { name: "Interact Club of LRI", role: "Member", dates: "2023 – 2025", url: "https://rotary3292news.com/interact-club-details-2020-21/", logo: "data:image/webp;base64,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", label: "Rotary club directory" },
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
              <span className="flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center rounded-xl bg-white p-1 overflow-hidden"><img src={club.logo} alt="" className="w-full h-full object-contain" /></span>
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
