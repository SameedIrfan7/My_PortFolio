import { useEffect } from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";

import {
  Footer,
  Navbar,
  CTA,
  CustomCursor,
} from "./components";
import { About, Contact, Home, Projects } from "./pages";
import FlightWorld from "./components/FlightScene";
import ScrollMotion from "./components/ScrollMotion";
import EditorialHero from "./components/EditorialHero";
import SelectedProjects from "./components/SelectedProjects";
import ScrollFocus from "./components/ScrollFocus";
import useLightweightMode from "./hooks/useLightweightMode";

// Smooth scroll controller for deep links (/about, #projects, etc.)
function ScrollHandler() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), 150);
      }
    } else if (location.pathname && location.pathname !== "/") {
      const id = location.pathname.replace("/", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), 150);
      }
    }
  }, [location]);

  return null;
}

const SinglePagePortfolio = () => {
  const lightweight = useLightweightMode();
  return (
    <div className="relative overflow-x-hidden">
      {!lightweight && <FlightWorld />}
      <div className="relative z-10">
        <ScrollMotion />
        <ScrollFocus />
        {!lightweight && <CustomCursor />}

        <Navbar />
        <ScrollHandler />

        <EditorialHero />

        <div className="about-light-surface">
          <About hideCTA={true} />
        </div>

        <div className="bg-transparent">
          <SelectedProjects />
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8">
          <CTA />
        </div>

        <div className="bg-[#181818]">
          <Contact />
        </div>

        <Footer />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <main className="bg-[#181818] min-h-screen text-[#C0C0C0] font-inter selection:bg-[#E10600] selection:text-white">
      <Router>
        <SinglePagePortfolio />
      </Router>
    </main>
  );
};

export default App;
