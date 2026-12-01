import { useEffect, useRef, useState } from "react";
import portrait from "../assets/images/personal/sameed_portrait_cutout.png";
import SiLogo from "../assets/images/SiLogo";
export default function EditorialHero() {
 const layer = useRef(null);
 const [intro,setIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(() => {const timer=setTimeout(()=>setIntro(false),1000);return ()=>clearTimeout(timer);},[]);
 return <>
 {intro && <div className="portfolio-intro" aria-hidden="true"><SiLogo width={120} height={80}/><span>Sameed Irfan</span><i/></div>}
 <section id="home" className="editorial-hero" onPointerMove={e=>{if(window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches)return;const r=e.currentTarget.getBoundingClientRect();layer.current.style.transform=`translateX(${(e.clientX-r.left-r.width/2)*.018}px)`;}} onPointerLeave={()=>{layer.current.style.transform='translateX(0)';}}>
 <h1 className="sr-only">Sameed Irfan — Software Engineer</h1>
 <div className="hero-meta"><span>Software engineer / Bengaluru</span><span>Portfolio · 2026</span></div>
 <div className="hero-stage"><div className="hero-big-name" aria-hidden="true">SAMEED<span>IRFAN</span></div><div className="hero-red-disc" aria-hidden="true"/><div ref={layer} className="hero-portrait-layer"><img src={portrait} alt="Sameed Irfan" fetchPriority="high"/></div><div className="hero-stage-caption"><span>Code. Systems. Impact.</span><span>01 / Introduction</span></div></div>
 <div className="hero-bottom"><p>I build software that<br/><em>makes work simpler.</em></p><div><span>Full-stack products, AI integrations<br/>and enterprise automation.</span><a href="#projects">Explore selected work <b aria-hidden="true">↗</b></a></div></div>
 <a href="#about" className="continue-scroll">Continue scrolling <span aria-hidden="true">↓</span></a>
 </section></>;
}
