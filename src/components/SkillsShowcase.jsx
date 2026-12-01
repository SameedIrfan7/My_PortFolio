import { skills } from "../constants";
import { useEffect, useRef } from 'react';

const allTools = [...skills,
  { name: 'Google Apps Script', type: 'Workspace automation', mark: 'GAS' },
  { name: 'Ansible', type: 'Infrastructure automation', mark: 'A' },
  { name: 'PostgreSQL', type: 'Relational database', mark: 'PG' },
  { name: 'Codex', type: 'AI coding', mark: '>_' },
  { name: 'Gemini', type: 'AI & multimodal', mark: '✦' },
];

export default function SkillsShowcase() {
  const grid = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('liquid-active', entry.isIntersecting);
    }), { rootMargin: '-35% 0px -35% 0px', threshold: 0 });
    grid.current.querySelectorAll('.skill-cell').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const activate = event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
    event.currentTarget.classList.add('liquid-active');
    event.currentTarget.getAnimations().forEach(animation => animation.cancel());
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      event.currentTarget.querySelector('.skill-cell-glow').animate([
        { clipPath: 'circle(0% at var(--pointer-x) var(--pointer-y))', opacity: 0 },
        { clipPath: 'circle(80% at var(--pointer-x) var(--pointer-y))', opacity: 1, offset: .65 },
        { clipPath: 'circle(110% at var(--pointer-x) var(--pointer-y))', opacity: 1 },
      ], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
  };
  return <div className="skills-showcase" ref={grid}>
    {allTools.map((skill) => <div className="skill-cell" key={skill.name}
      onPointerDown={activate}
      onPointerEnter={activate}
      onPointerLeave={event => event.currentTarget.classList.remove('liquid-active')}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
      }}>
      <div className="skill-cell-glow" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      {skill.imageUrl ? <img src={skill.imageUrl} alt="" /> : <b className="tool-lettermark" aria-hidden="true">{skill.mark}</b>}
      <span>{skill.name}</span>
      <small>{skill.type}</small>
    </div>)}
  </div>;
}
