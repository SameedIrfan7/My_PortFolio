import { skills } from "../constants";
import { useRef } from 'react';

const allTools = [...skills,
  { name: 'Google Apps Script', type: 'Workspace automation', mark: 'GAS' },
  { name: 'Ansible', type: 'Infrastructure automation', mark: 'A' },
  { name: 'PostgreSQL', type: 'Relational database', mark: 'PG' },
  { name: 'Codex', type: 'AI coding', mark: '>_' },
  { name: 'Gemini', type: 'AI & multimodal', mark: '✦' },
];

export default function SkillsShowcase() {
  const press = useRef(null);
  const rail = useRef(null);
  const move = direction => {
    const panel = rail.current?.querySelector('.skill-cell');
    if (!panel) return;
    const gap = Number.parseFloat(getComputedStyle(rail.current).columnGap) || 0;
    rail.current.scrollBy({
      left: direction * (panel.getBoundingClientRect().width + gap),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };
  const activate = event => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const ripple = event.currentTarget.querySelector('.tool-ripple');
    ripple.style.left = `${event.clientX - bounds.left}px`;
    ripple.style.top = `${event.clientY - bounds.top}px`;
    ripple.getAnimations().forEach(animation => animation.cancel());
    ripple.animate([
      { transform: 'translate(-50%, -50%) scale(.15)', opacity: 0 },
      { transform: 'translate(-50%, -50%) scale(.65)', opacity: .16, offset: .25 },
      { transform: 'translate(-50%, -50%) scale(1.2)', opacity: 0 },
    ], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' });
  };
  return <>
    <div className="skills-gallery-controls">
      <p>Explore the toolkit</p>
      <div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous technologies">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next technologies">→</button>
      </div>
    </div>
    <div
      className="skills-showcase"
      ref={rail}
      role="region"
      aria-label="Technology stack gallery"
      tabIndex={0}
      onKeyDown={event => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
    {allTools.map((skill) => <div className="skill-cell" key={skill.name}
      onPointerDown={event => { press.current = { x: event.clientX, y: event.clientY, id: event.pointerId }; }}
      onPointerEnter={event => { if (event.pointerType === 'mouse') activate(event); }}
      onPointerCancel={() => { press.current = null; }}
      onPointerUp={event => {
        const start = press.current;
        press.current = null;
        if (start?.id === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 12) activate(event);
      }}>
      <i className="tool-ripple" aria-hidden="true" style={{ position: 'absolute', width: 120, height: 120, borderRadius: '44% 56% 62% 38%', background: 'currentColor', opacity: 0, pointerEvents: 'none', zIndex: 0 }} />
      {skill.imageUrl ? <img src={skill.imageUrl} alt="" /> : <b className="tool-lettermark" aria-hidden="true">{skill.mark}</b>}
      <span>{skill.name}</span>
      <small>{skill.type}</small>
    </div>)}
    </div>
  </>;
}
