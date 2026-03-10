import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './About.css';

const timeline = [
  {
    year: '2020',
    title: 'First Canvas, First Console',
    description: 'Started both digital illustration and coding in the same month. Fell in love with both immediately.',
    icon: '🎨',
    type: 'origin',
  },
  {
    year: '2021',
    title: 'Design School + CS Coursework',
    description: 'Enrolled in graphic design while simultaneously tackling data structures. Yes, both at once.',
    icon: '📚',
    type: 'education',
  },
  {
    year: '2022',
    title: 'First Freelance Project',
    description: 'Landed a brand identity project for a local café. Built their website too. Got paid in lattes.',
    icon: '☕',
    type: 'milestone',
  },
  {
    year: '2023',
    title: 'Full-Stack Discovery',
    description: 'Dove into MERN stack development. Realized I could design AND build — dangerous combination.',
    icon: '💻',
    type: 'technical',
  },
  {
    year: '2024',
    title: 'Creative-Tech Collaboration',
    description: 'Collaborated with a startup team as their sole designer-developer. Shipped a full product.',
    icon: '🚀',
    type: 'milestone',
  },
  {
    year: 'Now',
    title: 'Building & Exploring',
    description: 'Freelancing, creating personal projects, and documenting the journey through film photography.',
    icon: '🌸',
    type: 'present',
  },
];

const values = [
  { icon: '🌿', title: 'Intentional Design', desc: 'Every visual choice should feel purposeful. Good design is invisible.' },
  { icon: '🧶', title: 'Cozy Code', desc: 'Writing clean, readable code that future-me will be grateful for.' },
  { icon: '📸', title: 'Visual Storytelling', desc: 'Photography and design are two sides of the same storytelling coin.' },
  { icon: '✨', title: 'Continuous Learning', desc: 'There\'s always a new thing to learn — that\'s what makes this fun.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const About = () => {
  return (
    <div className="about">
      {/* Hero */}
      <section className="about-hero section">
        <div className="about-hero-bg" />
        <div className="container about-hero-grid">
          <motion.div
            className="about-photo-side"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="photo-frame">
              <div className="photo-blob" />
              <div className="photo-placeholder">
                <span>🌸</span>
                <p>sara k.</p>
              </div>
              <div className="photo-badge badge-1">📍 Mumbai, India</div>
              <div className="photo-badge badge-2">🌙 night owl</div>
            </div>
          </motion.div>

          <motion.div
            className="about-intro"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="section-label">about me</p>
            <h1>The girl who codes<br /><em>and creates</em></h1>
            <p className="about-lead">
              I'm Sara — a creative-technical person who genuinely cannot choose between Figma and VS Code.
              So I use both. Every day.
            </p>
            <p className="about-body">
              My background spans graphic design, frontend development, and full-stack engineering.
              I believe the best digital products live at the intersection of thoughtful design and solid engineering.
              That intersection is my home.
            </p>
            <p className="about-body">
              Outside of screens, I shoot film photography 📷, maintain a slightly-too-serious tea collection 🍵,
              and am probably adding too many plants to my shelf 🪴.
            </p>
            <div className="about-actions">
              <a href="/resume.pdf" className="btn btn-primary" download>
                <FiDownload /> Download CV
              </a>
              <Link to="/contact" className="btn btn-outline">
                Say hello <FiArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">what i believe in</p>
            <h2>Values & Philosophy</h2>
          </motion.div>

          <div className="values-grid">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                className="value-card glass-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                whileHover={{ y: -6 }}
              >
                <div className="value-icon">{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-timeline section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label">the journey</p>
            <h2>My Creative-Technical Story</h2>
          </motion.div>

          <div className="timeline">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="timeline-card glass-card">
                  <div className="timeline-icon">{item.icon}</div>
                  <span className="timeline-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="timeline-dot" />
              </motion.div>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
