// Adapted from Aayush Duhan's Liquid Morph Floating Menu, retrieved via 21st.dev.
// Uses real section links, transform-based motion, and keyboard dismissal.
import { useEffect, useRef, useState } from 'react';
import './MorphMenu.css';
const links = [['Home','home'],['About','about'],['Projects','projects'],['Contact','contact']];
export default function MorphMenu() {
  const [open,setOpen]=useState(false);
  const root=useRef(null), trigger=useRef(null);
  useEffect(()=>{
    if(!open)return;
    const outside=e=>{if(!root.current.contains(e.target))setOpen(false);};
    const escape=e=>{if(e.key==='Escape'){setOpen(false);trigger.current.focus();}};
    document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
    return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
  },[open]);
  return <div ref={root} className={`morph-navigation ${open?'is-open':''}`} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}>
    <button ref={trigger} className="morph-trigger" type="button" aria-expanded={open} aria-controls="morph-links" onClick={()=>setOpen(!open)}><span>{open?'Close':'Menu'}</span><i aria-hidden="true"><b/><b/></i></button>
    <nav id="morph-links" aria-label="Main navigation" className="morph-panel" inert={open?undefined:''} aria-hidden={!open}>
      <p>Explore</p>{links.map(([label,id],index)=><a href={`#${id}`} key={id} tabIndex={open?0:-1} onClick={()=>setOpen(false)} style={{'--item-delay':`${index*55}ms`}}><span className="rolling-label"><span>{label}</span><span aria-hidden="true">{label}</span></span><small aria-hidden="true">0{index+1}</small></a>)}
    </nav>
  </div>;
}
