import { Link } from 'react-router-dom';
import { FiGithub, FiInstagram, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { href: 'https://github.com', icon: <FiGithub />, label: 'GitHub' },
    { href: 'https://instagram.com', icon: <FiInstagram />, label: 'Instagram' },
    { href: 'https://linkedin.com', icon: <FiLinkedin />, label: 'LinkedIn' },
    { href: 'https://twitter.com', icon: <FiTwitter />, label: 'Twitter' },
    { href: 'mailto:sara@example.com', icon: <FiMail />, label: 'Email' },
  ];

  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container footer-inner">
        <div className="footer-logo">
          <span className="logo-script">sara</span>
          <p className="footer-tagline">crafting with code & creativity ✦</p>
        </div>

        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="footer-socials">
          {links.map(({ href, icon, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="social-link">
              {icon}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} sara k. — made with <span className="heart">♥</span> & lots of matcha</p>
      </div>
    </footer>
  );
};

export default Footer;
