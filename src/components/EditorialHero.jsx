import { useEffect, useRef, useState } from "react";
import portrait from "../assets/images/personal/sameed_portrait_cutout.png";
import SiLogo from "../assets/images/SiLogo";

export default function EditorialHero() {
 const layer = useRef(null);
 const homeSection = useRef(null);
 const [phase,setPhase] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'complete' : 'idle');
 useEffect(() => {
  const section = homeSection.current;
  if (!section || !('IntersectionObserver' in window)) {
   setPhase('complete');
   return;
  }
  const timers = [];
  let homeVisible = false;
  const clearSequence = () => {
   timers.splice(0).forEach(clearTimeout);
  };
  const observer = new IntersectionObserver(([entry]) => {
   if (entry.isIntersecting === homeVisible) return;
   homeVisible = entry.isIntersecting;
   clearSequence();
   if (!homeVisible) {
    setPhase('idle');
    return;
   }
   if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setPhase('complete');
    return;
   }
   setPhase('name');
   timers.push(
    setTimeout(() => setPhase('portrait'), 1450),
    setTimeout(() => setPhase('details'), 2300),
    setTimeout(() => setPhase('complete'), 3000),
   );
  }, { threshold: .25 });
  observer.observe(section);
  return () => {
   clearSequence();
   observer.disconnect();
  };
 }, []);

 const showName = ['name', 'portrait', 'details', 'complete'].includes(phase);
 const showPortrait = ['portrait', 'details', 'complete'].includes(phase);
 const showDetails = ['details', 'complete'].includes(phase);
 return <>
 <section ref={homeSection} id="home" className="editorial-hero" onPointerMove={e=>{if(window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches)return;const r=e.currentTarget.getBoundingClientRect();layer.current.style.transform=`translateX(${(e.clientX-r.left-r.width/2)*.018}px)`;}} onPointerLeave={()=>{layer.current.style.transform='translateX(0)';}}>
 <h1 className="sr-only">Sameed Irfan</h1>
 <div className={`hero-meta hero-sequence-reveal${showDetails?' is-visible':''}`}><span>Bengaluru</span><span>Portfolio · 2026</span></div>
 <div className="hero-stage">
  <div className={`hero-big-name${showName?' is-visible':''}${phase==='name'?' is-typing':''}`} aria-hidden="true">
   <div className="hero-name-line">{Array.from('SAMEED').map((letter,index)=><span className="hero-name-character" key={`${letter}-${index}`} style={{'--char-delay':`${index * 90}ms`}}>{letter}</span>)}</div>
   <span className="hero-name-line">{Array.from('IRFAN').map((letter,index)=><span className="hero-name-character" key={`${letter}-${index}`} style={{'--char-delay':`${index * 90}ms`}}>{letter}</span>)}</span>
  </div>
  <div className={`hero-red-disc${showPortrait?' is-visible':''}`} aria-hidden="true"/>
  <div ref={layer} className={`hero-portrait-layer${showPortrait?' is-dropped':''}`}><img src={portrait} alt="Sameed Irfan" fetchPriority="high"/></div>
  <div className={`hero-stage-caption hero-sequence-reveal${showDetails?' is-visible':''}`}><span>Code. Systems. Impact.</span><span>01 / Introduction</span></div>
 </div>
 <div className={`hero-bottom hero-sequence-reveal${showDetails?' is-visible':''}`}><p>I build software that<br/><em>makes work simpler.</em></p><div><span>Full-stack products, AI integrations<br/>and enterprise automation.</span><a href="#projects">Explore selected work <b aria-hidden="true">↗</b></a></div></div>
 <a href="#about" className={`continue-scroll hero-sequence-reveal${showDetails?' is-visible':''}`}>Continue scrolling <span aria-hidden="true">↓</span></a>
 </section></>;
}
