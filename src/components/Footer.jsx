import SiLogo from "../assets/images/SiLogo";

const Footer = () => {
  return (
    <footer className="studio-footer">
      <div className="footer-top">
        <div className="footer-contact"><span className="footer-label">Have something in mind?</span><a href="mailto:sameedirfan7@gmail.com" className="footer-invitation">Let’s build<br/>something useful.<span aria-hidden="true">↗</span></a><a className="footer-email" href="mailto:sameedirfan7@gmail.com">sameedirfan7@gmail.com</a></div>
        <nav aria-label="Social links"><span className="footer-label">Elsewhere</span><a href="https://github.com/SameedIrfan7" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/sameed-irfan-7b767622b/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></nav>
        <div><span className="footer-label">What I build</span><ul><li>Full-stack applications</li><li>Enterprise automation</li><li>AI integrations</li><li>Data pipelines</li></ul></div>
        <nav aria-label="Footer navigation"><span className="footer-label">Explore</span><a href="#projects">Selected work</a><a href="#about">Experience</a><a href="#contact">Contact</a></nav>
      </div>
      <a href="#home" className="footer-signature" aria-label="Sameed Irfan, back to top"><SiLogo width={100} height={70}/><span>Sameed Irfan<span className="footer-period">.</span></span></a>
      <div className="footer-bottom"><span>Bengaluru, India · IST</span><span>© {new Date().getFullYear()} Sameed Irfan</span><a href="#home">Back to top ↑</a></div>
    </footer>
  );
};

export default Footer;
