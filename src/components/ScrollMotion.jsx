import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    const targets = document.querySelectorAll("#about h2:not(.intro-copy h2), #projects h2, #contact h1, .project-card, .experience-row");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("scroll-revealed");
        } else {
          entry.target.classList.remove("scroll-revealed");
        }
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    targets.forEach((target) => {
      target.classList.add("scroll-reveal");
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("scroll-reveal", "scroll-revealed"));
    };
  }, []);

  return null;
}
