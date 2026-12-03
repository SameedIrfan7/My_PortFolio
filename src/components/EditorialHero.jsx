import { useEffect, useRef, useState } from "react";
import portrait from "../assets/images/personal/sameed_portrait_cutout.png";
import SiLogo from "../assets/images/SiLogo";
export default function EditorialHero() {
 const layer = useRef(null);
 const homeSection = useRef(null);
 const [intro,setIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [typing,setTyping] = useState(false);
 useEffect(() => {const timer=setTimeout(()=>setIntro(false),1000);return ()=>clearTimeout(timer);},[]);
 useEffect(() => {
  const section = homeSection.current;
  if (!section || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
   setTyping(entry.isIntersecting && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, { threshold: .25 });
  observer.observe(section);
  return () => observer.disconnect();
 }, []);
 return <>
 {intro && <div className="portfolio-intro" aria-hidden="true"><SiLogo width={120} height={80}/><span>Sameed Irfan</span><i/></div>}
 <section ref={homeSection} id="home" className="editorial-hero" onPointerMove={e=>{if(window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches)return;const r=e.currentTarget.getBoundingClientRect();layer.current.style.transform=`translateX(${(e.clientX-r.left-r.width/2)*.018}px)`;}} onPointerLeave={()=>{layer.current.style.transform='translateX(0)';}}>
 <h1 className="sr-only">Sameed Irfan — Software Engineer</h1>
 <div className="hero-meta"><span>Software engineer / Bengaluru</span><span>Portfolio · 2026</span></div>
 <div className="hero-stage"><div className={`hero-big-name${typing?' is-typing':''}`} aria-hidden="true"><div className="hero-name-line">{Array.from('SAMEED').map((letter,index)=><span className="hero-name-character" key={`${letter}-${index}`} style={{'--char-delay':`${index * 90}ms`}}>{letter}</span>)}</div><span className="hero-name-line">{Array.from('IRFAN').map((letter,index)=><span className="hero-name-character" key={`${letter}-${index}`} style={{'--char-delay':`${index * 90}ms`}}>{letter}</span>)}</span></div><div className="hero-red-disc" aria-hidden="true"/><div ref={layer} className="hero-portrait-layer"><img src={portrait} alt="Sameed Irfan" fetchPriority="high"/></div><div className="hero-stage-caption"><span>Code. Systems. Impact.</span><span>01 / Introduction</span></div></div>
 <div className="hero-bottom"><p>I build software that<br/><em>makes work simpler.</em></p><div><span>Full-stack products, AI integrations<br/>and enterprise automation.</span><a href="#projects">Explore selected work <b aria-hidden="true">↗</b></a></div></div>
 <a href="#about" className="continue-scroll">Continue scrolling <span aria-hidden="true">↓</span></a>
 </section></>;
}
