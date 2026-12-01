import { useEffect, useRef, useState } from "react";

import { CTA } from "../components";
import { experiences, skills } from "../constants";
import claudeLogo from "../assets/icons/claude.svg";
import SkillsShowcase from "../components/SkillsShowcase";
import cognizantMark from '../assets/images/cognizant_horizontal_white.png';


const certifications = [
  {
    title: "Claude Certified Architect – Foundations",
    issuer: "Anthropic",
    badge: "AI Architecture",
    color: "#E10600",
    icon: claudeLogo
  },
  {
    title: "DevOps Foundation Training",
    issuer: "HCL Software",
    badge: "CI/CD & Automation",
    color: "#C0C0C0"
  },
  {
    title: "B.E. Information Science & Engineering",
    issuer: "PES College of Engineering, Mandya (2021 – 2025)",
    badge: "Degree · CGPA: 7.6",
    color: "#E10600"
  }
];

const skillGroups = [
  { label: "Languages", names: ["Python", "JavaScript", "TypeScript", "Java", "SQL & Relational DBs"] },
  { label: "Product engineering", names: ["React.js", "Next.js", "Node.js", "Tailwind CSS", "Three.js / WebGL"] },
  { label: "Data, AI & delivery", names: ["MongoDB & Supabase", "Claude & LLM APIs", "Docker & DevOps", "Git & GitHub Actions"] },
];

const About = ({ hideCTA = false }) => {
  const credentialsGridRef = useRef(null);
  const [visibleCredentialCards, setVisibleCredentialCards] = useState([]);

  useEffect(() => {
    const cards = Array.from(
      credentialsGridRef.current?.querySelectorAll("[data-credential-index]") || []
    );

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisibleCredentialCards(cards.map((card) => Number(card.dataset.credentialIndex)));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const enteringCards = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => Number(entry.target.dataset.credentialIndex));

        if (enteringCards.length) {
          setVisibleCredentialCards((visible) =>
            Array.from(new Set([...visible, ...enteringCards]))
          );
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="max-container text-[#C0C0C0] pt-20">
      {/* Header */}
      <div className="pb-10 sm:pb-12">
        <div className="max-w-3xl">
          <span className="about-eyebrow">
            01 / Engineering with purpose
          </span>
          <h2 className="about-statement">
            Sameed Irfan —<br />
            <span>Software engineer.</span>
          </h2>

          <div className="mt-6 flex flex-col gap-4 text-[#C0C0C0] leading-relaxed text-base md:text-lg font-inter">
            <p>
              I turn repetitive operations into software that runs itself. At <strong className="text-white">Cognizant</strong>, I build automation, data pipelines, and full-stack tools for enterprise teams.
            </p>
            <p className="text-sm text-slate-400">
              One example: a reconciliation engine that checks 4,000+ records in under 30 seconds—replacing a daily 60–90 minute task.
            </p>
          </div>

          {/* Quick Metrics in Signal Red, White, Silver */}
          <div className="impact-console">
            <div className="impact-flow" aria-hidden="true"><span>INPUT</span><i/><i/><i/><b>SI / ENGINE</b><i/><i/><span>VERIFIED</span></div>
            <div className="flex items-center justify-between gap-5 py-4 border-b border-[#333333] sm:border-0 sm:py-6 sm:flex-col sm:items-start">
              <span className="impact-time"><del>60–90m</del><b>→</b><strong>&lt;30s</strong></span>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono text-right sm:text-left">Daily reconciliation</span>
            </div>
            <div className="flex items-center justify-between gap-5 py-4 border-b border-[#333333] sm:border-0 sm:py-6 sm:flex-col sm:items-start">
              <span className="text-2xl md:text-3xl font-black text-white font-space">4,000+</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono text-right sm:text-left">Records Automated</span>
            </div>
            <div className="flex items-center justify-between gap-5 py-4 sm:py-6 sm:flex-col sm:items-start">
              <span className="text-2xl md:text-3xl font-black text-[#C0C0C0] font-space">20+ Mo.</span>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono text-right sm:text-left">Enterprise Exp.</span>
            </div>
          </div>
        </div>

      </div>

      {/* ── Credentials & Education ── */}
      <div className="py-12 border-t border-[#333333]">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-[#E10600] shadow-[0_0_10px_#E10600]" />
          <h3 className="subhead-text text-white font-space">Credentials &amp; Education</h3>
        </div>

        <div ref={credentialsGridRef} className="credential-stage grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {certifications.map((item, index) => (
            <div
              key={item.title}
              data-credential-index={index}
              onPointerMove={event => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--liquid-x', `${event.clientX - bounds.left}px`);
                event.currentTarget.style.setProperty('--liquid-y', `${event.clientY - bounds.top}px`);
              }}
              style={{
                transitionDelay: `${index * 120}ms`,
                animationDelay: `${index * 140}ms`,
                background: "rgba(36, 36, 36, 0.46)",
                borderColor: "rgba(192, 192, 192, 0.18)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
              className={`credential-card ${
                index % 2 === 0 ? "credential-card-from-left" : "credential-card-from-right"
              } ${
                visibleCredentialCards.includes(index) ? "is-visible" : ""
              } p-6 rounded-2xl bg-[#242424] border border-[#383838] hover:border-[#E10600]/60 hover:shadow-[0_0_25px_rgba(225,6,0,0.15)] flex flex-col justify-between`}
            >
              <span className="credential-number" aria-hidden="true">0{index + 1}</span>
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
                    style={{
                      background: `${item.color}18`,
                      color: item.color,
                      border: `1px solid ${item.color}45`,
                    }}
                  >
                    {item.badge}
                  </span>
                  {item.icon && (
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-5 h-5 object-contain"
                    />
                  )}
                </div>
                <h4 className="text-lg font-semibold text-white mt-4 font-space">
                  {item.title}
                </h4>
              </div>
              <p className="text-sm text-slate-400 mt-2 font-mono">
                {item.issuer}
              </p>
            </div>
          ))}
        </div>
      </div>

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
