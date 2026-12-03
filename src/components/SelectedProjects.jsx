import { useEffect, useRef, useState } from "react";
import { projects } from "../constants";
import "./ProjectRail.css";

function ProjectPanel({ project, index, style }) {
  const specificRepo = project.github && project.github !== 'https://github.com/SameedIrfan7';
  return <article className="work-panel project-orbit-card" style={style} onPointerMove={event => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    event.currentTarget.querySelector('.work-art').style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(${-y * 5}px)`;
  }} onPointerLeave={event => { event.currentTarget.querySelector('.work-art').style.transform = ''; }}>
    <div className={`work-art work-art-${index % 3}`}>
      <span className="work-number" aria-hidden="true">{String(index + 1).padStart(2,'0')}</span>
      <img src={project.iconUrl} alt="" loading="lazy" />
      <span className="work-category">{project.category}</span>
    </div>
    <div className="work-copy">
      <span className="work-kicker">{project.isLive ? 'Live product' : 'Engineering project'} / {String(index + 1).padStart(2,'0')}</span>
      <h3>{project.name.split(' – ')[0]}</h3>
      <p className="work-outcome">{project.outcome}</p>
      <details className="work-details"><summary>Project details</summary><p>{project.description}</p>
        <ul className="work-highlights">{project.highlights?.map(text => <li key={text}>{text}</li>)}</ul>
      </details>
      <ul className="work-stack" aria-label="Technologies">{project.stack?.map(text => <li key={text}>{text}</li>)}</ul>
      <div className="work-links">
        {project.live && <a href={project.live}>Explore live site <span aria-hidden="true">↗</span></a>}
        {project.github && <a href={project.github}>{specificRepo ? 'GitHub source' : 'GitHub profile'} <span aria-hidden="true">↗</span></a>}
        {!project.live && !specificRepo && <a href="#contact">Ask about this project <span aria-hidden="true">↗</span></a>}
      </div>
    </div>
  </article>;
}

export default function SelectedProjects() {
  const [filter, setFilter] = useState('All');
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const [dragRotation, setDragRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef(null);
  useEffect(() => {
    const updateViewportWidth = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', updateViewportWidth);
    return () => window.removeEventListener('resize', updateViewportWidth);
  }, []);

  const visible = projects.filter(project => filter === 'All'
    || (filter === 'Live apps' ? project.isLive
      : filter === 'Data & operations' ? ['Enterprise Ops', 'Distributed Data'].includes(project.badge)
        : ['Live AI Web App', 'ML & IoT', 'AI Automation', 'Edge-AI & PWA'].includes(project.badge)));
  const cardWidth = Math.min(420, viewportWidth * .82);
  const orbitRadius = visible.length > 2
    ? Math.round(cardWidth / (2 * Math.tan(Math.PI / visible.length)))
    : visible.length === 2 ? Math.round(cardWidth * .85) : 0;
  const startDrag = event => {
    if (window.innerWidth <= 760
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || event.button !== 0
      || event.target.closest('a,button,summary')) return;
    dragStart.current = { x: event.clientX, rotation: dragRotation };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = event => {
    if (!dragStart.current) return;
    const distance = event.clientX - dragStart.current.x;
    if (Math.abs(distance) < 5) return;
    event.preventDefault();
    setDragging(true);
    setDragRotation(dragStart.current.rotation + distance * .45);
  };
  const endDrag = () => {
    dragStart.current = null;
    setDragging(false);
  };

  return <section id="projects" className="selected-work">
    <div className="work-heading"><div><span className="work-kicker">A selection of what I build</span><h2>Selected<br/><span>work.</span></h2></div><p>Products people use.<br/>Systems that save time.<br/>Ideas brought to life.</p></div>
    <div className="work-filters" aria-label="Filter projects">{['All', 'Live apps', 'Data & operations', 'AI & ML'].map(name => <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}<span aria-live="polite">{visible.length} projects</span></div>
    <div
      className={`project-orbit-stage${dragging ? ' is-dragging' : ''}`}
      role="region"
      aria-label="Selected projects. Swipe or drag to rotate the gallery."
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="project-orbit-drag" style={{ '--drag-rotation': `${dragRotation}deg` }}>
      <div key={filter} className={`project-orbit-ring${visible.length < 2 ? ' is-static' : ''}`}>
        {visible.map((project, index) => (
          <ProjectPanel
            key={project.name}
            project={project}
            index={index}
            style={{
              '--orbit-angle': `${index * 360 / visible.length}deg`,
              '--orbit-radius': `${orbitRadius}px`,
            }}
          />
        ))}
      </div>
      </div>
    </div>
  </section>;
}
