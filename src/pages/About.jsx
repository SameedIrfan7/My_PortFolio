import AboutIntro from "../components/AboutIntro";

import { CTA } from "../components";
import { experiences, skills } from "../constants";
import SkillsShowcase from "../components/SkillsShowcase";
import cognizantMark from '../assets/images/cognizant_horizontal_white.png';


const skillGroups = [
  { label: "Languages", names: ["Python", "JavaScript", "TypeScript", "Java", "SQL & Relational DBs"] },
  { label: "Product engineering", names: ["React.js", "Next.js", "Node.js", "Tailwind CSS", "Three.js / WebGL"] },
  { label: "Data, AI & delivery", names: ["MongoDB & Supabase", "Claude & LLM APIs", "Docker & DevOps", "Git & GitHub Actions"] },
];

const About = ({ hideCTA = false }) => {
  return (
    <section id="about" className="max-container text-[#C0C0C0] pt-20">
      <AboutIntro />

      {/* ── Skills Section (Charcoal + Moonlit Silver + Red Accents) ── */}
      <div className="py-12 border-t border-[#333333] flex flex-col">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.4)]" />
          <h3 className="subhead-text text-white font-space">Tools I work with</h3>
        </div>
        <p className="text-slate-400 mt-2 text-sm font-inter">
          Core technologies, frameworks, and pipelines I engineer with daily.
        </p>

        <SkillsShowcase />
        <div className="hidden">
          {skillGroups.map((group, index) => (
            <div key={group.label} className="grid gap-4 py-6 border-b border-[#383838] md:grid-cols-[13rem_1fr] md:gap-8">
              <div className="flex items-baseline gap-4">
                <span className="text-xs font-mono text-[#E10600]">0{index + 1}</span>
                <h4 className="text-base font-semibold text-white font-space">{group.label}</h4>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-3" aria-label={group.label}>
                {group.names.filter((name) => skills.some((skill) => skill.name === name)).map((name) => (
                  <li key={name} className="text-sm sm:text-base text-[#C0C0C0] leading-relaxed">{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Work Experience Timeline ── */}
      <div className="professional-experience">
        <div>
          <h3 className="career-heading">Professional<br />Experience</h3>
        </div>

        <div className="company-journey-heading"><img src={cognizantMark} alt="Cognizant" /><p>February 2025 — Present</p></div>
        <div className="company-journey mt-10">
          {[...experiences].reverse().map((experience, index) => (
            <article className="experience-row career-entry" key={experience.title}>
              <span className="career-milestone" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div className="career-copy">
                <h4 className="career-role-title">{experience.title}</h4>
                <p className="career-date">{experience.date}</p>
                <details className="career-details"><summary>Role & responsibilities</summary><ul>{experience.points.map(point => <li key={point}>{point}</li>)}</ul></details>
              </div>
            </article>
          ))}
        </div>
      </div>

      {!hideCTA && (
        <>
          <hr className="border-[#333333] my-8" />
          <CTA />
        </>
      )}
    </section>
  );
};

export default About;
