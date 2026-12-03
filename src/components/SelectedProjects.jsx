import { useEffect, useRef, useState } from "react";
import { projects } from "../constants";
import "./ProjectRail.css";

function ProjectPanel({ project, index }) {
  const ref = useRef(null);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!ref.current) return;
        if (query.matches) { ref.current.style.translate = ''; return; }
        const bounds = ref.current.getBoundingClientRect();
        if (bounds.bottom < -100 || bounds.top > window.innerHeight + 100) return;
        const distance = Math.max(-1, Math.min(1, (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight));
        const strength = window.innerWidth < 768 ? 18 : 44;
        ref.current.style.translate = `0 ${distance * strength * (index % 2 ? -1 : 1)}px`;
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    query.addEventListener('change', update);
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); query.removeEventListener('change', update); };
  }, [index]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        ref.current?.classList.add('work-entered');
        observer.disconnect();
      }
    }, { threshold: .08 });
    ref.current.classList.add('work-pending');
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const specificRepo = project.github && project.github !== 'https://github.com/SameedIrfan7';
  return <article ref={ref} className="work-panel" onPointerMove={event => {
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
      <ul className="work-highlights">{project.highlights?.map(text => <li key={text}>{text}</li>)}</ul></details>
      <ul className="work-stack" aria-label="Technologies">{project.stack?.map(text=><li key={text}>{text}</li>)}</ul>
      <div className="work-links">
        {project.live && <a href={project.live}>Explore live site <span aria-hidden="true">↗</span></a>}
        {project.github && <a href={project.github}>{specificRepo ? 'GitHub source' : 'GitHub profile'} <span aria-hidden="true">↗</span></a>}
        {!project.live && !specificRepo && <a href="#contact">Ask about this project <span aria-hidden="true">↗</span></a>}
      </div>
    </div>
  </article>;
}

export default function SelectedProjects() {
  const [filter,setFilter] = useState('All');
  const rail = useRef(null);
  const [position,setPosition] = useState(0);
  const [playing,setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const interacting = useRef(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const element = rail.current;
      if (!element || document.hidden || interacting.current || element.contains(document.activeElement)) return;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const card = element.querySelector('article');
      const step = (card?.getBoundingClientRect().width || element.clientWidth) + 20;
      const atEnd = element.scrollLeft >= element.scrollWidth - element.clientWidth - 5;
      element.scrollTo({ left: atEnd ? 0 : element.scrollLeft + step, behavior: 'smooth' });
    }, 3200);
    return () => clearInterval(timer);
  }, [playing, filter]);
  const move = direction => {
    const element = rail.current;
    if (!element) return;
    const card = element.querySelector('article');
    element.scrollBy({ left: direction * ((card?.getBoundingClientRect().width || element.clientWidth) + 20), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  useEffect(() => { setPosition(0); if (rail.current) rail.current.scrollLeft = 0; }, [filter]);
  const visible = projects.filter(p => filter === 'All' || (filter === 'Live apps' ? p.isLive : filter === 'Data & operations' ? ['Enterprise Ops','Distributed Data'].includes(p.badge) : ['Live AI Web App','ML & IoT','AI Automation','Edge-AI & PWA'].includes(p.badge)));
  return <section id="projects" className="selected-work">
    <div className="work-heading"><div><span className="work-kicker">A selection of what I build</span><h2>Selected<br/><span>work.</span></h2></div><p>Products people use.<br/>Systems that save time.<br/>Ideas brought to life.</p></div>
    <div className="work-filters" aria-label="Filter projects">{['All','Live apps','Data & operations','AI & ML'].map(name=><button key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}</button>)}<span aria-live="polite">{visible.length} projects</span></div>
    <div className="project-carousel-controls"><span>Continue exploring <span aria-hidden="true">↔</span></span><div><span>{Math.min(position + 1, visible.length)} / {visible.length}</span><button type="button" onClick={()=>setPlaying(value=>!value)} aria-label={playing ? 'Pause automatic slides' : 'Play automatic slides'}>{playing ? 'Ⅱ' : '▶'}</button><button type="button" onClick={()=>move(-1)} aria-label="Previous projects">←</button><button type="button" onClick={()=>move(1)} aria-label="Next projects">→</button></div></div>
    <div key={filter} ref={rail} className="work-grid project-carousel" role="region" aria-label="Selected projects carousel" tabIndex={0} onPointerEnter={event=>{if(event.pointerType==='mouse')interacting.current=true;}} onPointerLeave={()=>{interacting.current=false;}} onPointerDown={()=>setPlaying(false)} onKeyDown={event=>{if(event.target !== event.currentTarget)return;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}}} onScroll={event=>{const width=event.currentTarget.querySelector('article')?.getBoundingClientRect().width || 1;setPosition(Math.round(event.currentTarget.scrollLeft/(width+20)));}}>{visible.map((p,index)=><ProjectPanel key={p.name} project={p} index={index}/>)}</div>
  </section>;
}
