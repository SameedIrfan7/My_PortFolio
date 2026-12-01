const SiLogo = ({ className = "", width = 60, height = 40 }) => (
  <svg viewBox="0 0 60 40" width={width} height={height} className={className} aria-hidden="true" fill="none">
    <path d="M31 7H15L7 15l19 10-8 8H2" stroke="currentColor" strokeWidth="5" />
    <path d="M46 7 33 33M40 7h16M24 33h16" stroke="#E10600" strokeWidth="5" />
  </svg>
);

export default SiLogo;
