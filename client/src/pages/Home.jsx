import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiInstagram } from 'react-icons/fi';
import './Home.css';

const floatingShapes = [
  { emoji: '🌸', style: { top: '18%', left: '8%', animationDuration: '6s' } },
  { emoji: '✦', style: { top: '35%', right: '6%', animationDuration: '7s', animationDelay: '1s' } },
  { emoji: '🌿', style: { top: '65%', left: '5%', animationDuration: '8s', animationDelay: '2s' } },
  { emoji: '💜', style: { top: '12%', right: '20%', animationDuration: '5.5s', animationDelay: '0.5s' } },
  { emoji: '⋆', style: { top: '80%', right: '10%', animationDuration: '9s', animationDelay: '1.5s' } },
  { emoji: '🍄', style: { top: '55%', right: '25%', animationDuration: '7.5s', animationDelay: '3s' } },
];

const featuredWork = [
  {
    title: 'Bloom — Brand Identity',
    category: 'Creative',
    color: '#f4c2c2',
    icon: '🌸',
  },
  {
    title: 'Velvet — E-Commerce',
    category: 'Technical',
    color: '#c9b8e8',
    icon: '💻',
  },
  {
    title: 'Reverie — Photo Journal',
    category: 'Both',
    color: '#b5c9b5',
    icon: '📷',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] },
  }),
};

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" />

        {floatingShapes.map((s, i) => (
          <div key={i} className="floating-shape" style={s.style}>
            {s.emoji}
          </div>
        ))}

        <div className="container hero-content">
          <motion.div className="hero-text" initial="hidden" animate="visible">
            <motion.p className="hero-greeting" variants={fadeUp} custom={0}>
              <span className="greeting-wave">👋</span> hey, i'm
            </motion.p>

            <motion.h1 className="hero-name" variants={fadeUp} custom={1}>
              Sara K.
              <span className="name-decoration">✦</span>
            </motion.h1>

            <motion.div className="hero-roles" variants={fadeUp} custom={2}>
              <span className="role-tag">Designer</span>
              <span className="role-separator">·</span>
              <span className="role-tag">Developer</span>
              <span className="role-separator">·</span>
              <span className="role-tag">Creator</span>
            </motion.div>

            <motion.p className="hero-bio" variants={fadeUp} custom={3}>
              I build things that are <em>beautiful</em> and <em>functional</em> — somewhere between
              the aesthetic of a cozy corner café and the precision of clean code.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeUp} custom={4}>
              <Link to="/projects" className="btn btn-primary">
                View my work <FiArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Let's chat ☕
              </Link>
            </motion.div>

            <motion.div className="hero-socials" variants={fadeUp} custom={5}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <FiGithub /> GitHub
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FiInstagram /> @saraesthetic
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="avatar-frame">
              <div className="avatar-blob" />
              <div className="avatar-ring ring-1" />
              <div className="avatar-ring ring-2" />
              <div className="avatar-emoji">🌸</div>
              <div className="avatar-card card-1">
                <span>✨</span> React dev
              </div>
              <div className="avatar-card card-2">
                <span>🎨</span> Visual design
              </div>
              <div className="avatar-card card-3">
                <span>📸</span> Photography
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-dot" />
          <p>scroll to explore</p>
        </div>
      </section>

      {/* About snippet */}
      <section className="home-about section">
        <div className="container">
          <motion.div
            className="about-snippet glass-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="snippet-deco">✦</div>
            <p className="section-label">a little about me</p>
            <h2>Creative at heart.<br /><em>Technical by choice.</em></h2>
            <p>
              I'm a designer-developer hybrid who loves bridging the gap between beautiful design and
              working code. When I'm not pushing pixels or writing React components, you'll find me
              journaling, taking film photos, or hunting for the perfect matcha latte.
            </p>
            <Link to="/about" className="btn btn-outline">
              Read more <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured work */}
      <section className="home-work section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">selected work</p>
            <h2 className="section-title">Featured Projects</h2>
          </motion.div>

          <div className="work-grid">
            {featuredWork.map((work, i) => (
              <motion.div
                key={work.title}
                className="work-card glass-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
              >
                <div className="work-card-icon" style={{ background: work.color + '40' }}>
                  <span>{work.icon}</span>
                </div>
                <span className="work-category">{work.category}</span>
                <h3>{work.title}</h3>
                <Link to="/projects" className="work-link">
                  View project <FiArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/projects" className="btn btn-primary">
              All projects <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-cta section">
        <div className="container">
          <motion.div
            className="cta-card glass-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="cta-emojis">🌸 ✨ 💻</div>
            <h2>Let's make something<br /><em>beautiful together</em></h2>
            <p>Whether it's a passion project, a startup idea, or just a creative collaboration — I'm all ears.</p>
            <Link to="/contact" className="btn btn-primary">
              Get in touch <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
