import { useEffect } from 'react';

export default function ScrollFocus() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const selector = '#about h2, #about h3, #about h4, #about p, #projects h2, #projects h3, #projects p, .hero-bottom p';
    let nodes = [];
    let frame = 0;
    const clear = () => nodes.forEach(node => { node.style.removeProperty('filter'); node.style.removeProperty('opacity'); node.style.removeProperty('text-shadow'); });
    const render = () => {
      frame = 0;
      if (reduced.matches) { clear(); return; }
      const height = window.innerHeight;
      // Keep a wide reading zone; soften only the viewport's outer edges.
      const measurements = nodes.map(node => ({ node, box: node.getBoundingClientRect() }));
      measurements.forEach(({ node, box }) => {
        if (!box.height || box.bottom < -100 || box.top > height + 100) return;
        const centre = box.top + Math.min(box.height, 100) / 2;
        const edge = Math.max(0, Math.min(1, (Math.abs(centre - height * .52) / (height * .5) - .62) / .38));
        const amount = edge * edge * (3 - 2 * edge);
        const focused = node.contains(document.activeElement) || node.closest('details[open]');
        node.style.filter = focused || amount < .01 ? 'none' : `blur(${(amount * 3.5).toFixed(2)}px)`;
        node.style.opacity = focused ? '1' : String(1 - amount * .15);
        node.style.textShadow = focused || amount < .08 ? 'none' : `${(amount * 1.5).toFixed(2)}px 0 rgba(255,40,25,.35), ${(-amount * 1.5).toFixed(2)}px 0 rgba(20,160,210,.35)`;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const collect = () => { clear(); nodes = Array.from(document.querySelectorAll(selector)).filter(node => !node.closest('.professional-experience, .credential-stage, .about-composition')); schedule(); };
    const observer = new MutationObserver(collect);
    observer.observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
    collect();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); clear(); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); reduced.removeEventListener('change', schedule); };
  }, []);
  return null;
}
