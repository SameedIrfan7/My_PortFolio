import { useEffect, useRef } from 'react';
import './AboutIntro.css';

const credentials = [
  ['Claude Certified Architect', 'Foundations', 'Anthropic'],
  ['DevOps Foundation Training', 'CI/CD & automation', 'HCL Software'],
  ['Information Science & Engineering', 'Bachelor of Engineering', 'PES College of Engineering, Mandya · 2021–2025'],
];

export default function AboutIntro() {
  const root = useRef(null);
  useEffect(() => {
    const nodes = root.current.querySelectorAll('[data-rise]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    const setup = () => {
      observer?.disconnect();
      nodes.forEach(node => node.classList.remove('rise-ready', 'rise-in'));
      if (reduced.matches || !('IntersectionObserver' in window)) return;
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        entry.target.classList.toggle('rise-in', entry.isIntersecting);
      }), { threshold: .12, rootMargin: '0px 0px -35px 0px' });
      nodes.forEach(node => { node.classList.add('rise-ready'); observer.observe(node); });
    };
    setup();
    reduced.addEventListener('change', setup);
    return () => { observer?.disconnect(); reduced.removeEventListener('change', setup); };
  }, []);
  return <div className="about-composition" ref={root}>
    <div className="about-introduction">
      <div className="intro-copy">
        <p className="intro-label" data-rise>About / Sameed Irfan</p>
        <h2 aria-label="Software that makes work simpler">
          {['Software that', 'makes work', 'simpler.'].map((line, i) => <span className="intro-line" key={line}><span data-rise style={{ '--rise-delay': `${i * 90}ms` }}>{line}</span></span>)}
        </h2>
        <p data-rise>I turn repetitive operations into software that runs itself. At <strong>Cognizant</strong>, I build automation, data pipelines, and full-stack tools for enterprise teams.</p>
      </div>
      <aside className="reconciliation-study" data-rise aria-label="Reconciliation automation result">
        <p className="intro-label">A daily task, re-engineered</p>
        <div className="study-before"><span>Before</span><del>60–90 min</del><div className="study-track"><i /></div></div>
        <div className="study-after"><span>After</span><strong>&lt;30<span>sec</span></strong><div className="study-track"><i /></div></div>
        <p>4,000+ records checked.<br />One automated reconciliation engine.</p>
        <a href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
      </aside>
    </div>
    <section className="education-composition" aria-labelledby="education-title">
      <div className="education-heading" data-rise><h3 id="education-title">Learning,<br />put into practice.</h3><p>Credentials & education</p></div>
      <div className="education-items">{credentials.map(([title, subtitle, issuer], i) => <article data-rise key={title} style={{ '--rise-delay': `${i * 100}ms` }}>
        <p className="education-type">{subtitle}</p><h4>{title}</h4><p>{issuer}</p>
      </article>)}</div>
    </section>
  </div>;
}
