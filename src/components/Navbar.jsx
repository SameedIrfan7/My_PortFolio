import { useState, useEffect } from "react";
import SiLogo from "../assets/images/SiLogo";

const navItems = [
  { name: "Home", targetId: "home" },
  { name: "About", targetId: "about" },
  { name: "Projects", targetId: "projects" },
  { name: "Contact", targetId: "contact" },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      const sections = ["contact", "projects", "about", "home"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{
        background: "rgba(24, 24, 24, 0.92)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(192, 192, 192, 0.12)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center shrink-0 focus:outline-none cursor-pointer"
            aria-label="Scroll to top"
          >
            <SiLogo />
          </a>

          {/* Desktop Single-Page Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.targetId;
              return (
                <a
                  key={item.name}
                  href={`#${item.targetId}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-sm font-medium transition-colors duration-200 tracking-wide font-space cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "text-[#E10600] font-semibold"
                      : "text-[#C0C0C0] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E10600]" />
                  )}
                  <span>{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: LinkedIn + mobile menu */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/SameedIrfan7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C0C0C0] hover:text-[#E10600] transition-colors duration-200"
              aria-label="GitHub profile"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.14c-3.22.7-3.9-1.37-3.9-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.57-.3-5.27-1.29-5.27-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.05 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.41-2.71 5.39-5.29 5.68.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/sameed-irfan-7b767622b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C0C0C0] hover:text-[#E10600] transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>

            <button
              className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <span
                className={`block h-0.5 w-6 bg-slate-300 transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-slate-300 transition-all duration-300 ${
                  isMenuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-slate-300 transition-all duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          background: "rgba(24, 24, 24, 0.98)",
          borderTop: isMenuOpen ? "1px solid rgba(225, 6, 0, 0.2)" : "none",
        }}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {navItems.map((item) => {
            const isActive = activeSection === item.targetId;
            return (
              <a
                key={item.name}
                href={`#${item.targetId}`}
                onClick={closeMenu}
                aria-current={isActive ? "location" : undefined}
                className={`text-left text-sm font-medium transition-colors duration-200 tracking-wide font-space flex items-center gap-2 ${
                  isActive
                    ? "text-[#E10600] font-semibold"
                    : "text-[#C0C0C0] hover:text-white"
                }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E10600]" />
                )}
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
