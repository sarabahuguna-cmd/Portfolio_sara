import { motion } from 'framer-motion';
import './Skills.css';

const creativeSkills = [
  { name: 'UI/UX Design', level: 90, icon: '🎨', color: 'var(--blush)' },
  { name: 'Brand Identity', level: 85, icon: '✦', color: 'var(--rose)' },
  { name: 'Digital Illustration', level: 80, icon: '🖌️', color: 'var(--lavender)' },
  { name: 'Photography', level: 75, icon: '📷', color: 'var(--sage)' },
  { name: 'Typography', level: 88, icon: '🔤', color: 'var(--blush)' },
  { name: 'Motion Design', level: 65, icon: '🎬', color: 'var(--lavender)' },
];

const technicalSkills = [
  { name: 'React.js', level: 92, icon: '⚛️', color: 'var(--blush)' },
  { name: 'Node.js', level: 85, icon: '🟩', color: 'var(--sage)' },
  { name: 'MongoDB', level: 80, icon: '🍃', color: 'var(--sage)' },
  { name: 'JavaScript', level: 90, icon: '🌟', color: 'var(--lavender)' },
  { name: 'CSS / Sass', level: 95, icon: '💅', color: 'var(--rose)' },
  { name: 'TypeScript', level: 75, icon: '🔷', color: 'var(--lavender)' },
  { name: 'Git / GitHub', level: 88, icon: '🐙', color: 'var(--blush)' },
  { name: 'Figma', level: 92, icon: '🎯', color: 'var(--rose)' },
];

const tools = [
  { name: 'Figma', icon: '🎯' },
  { name: 'VS Code', icon: '💻' },
  { name: 'Procreate', icon: '🖌️' },
  { name: 'Lightroom', icon: '📸' },
  { name: 'Notion', icon: '📝' },
  { name: 'Vercel', icon: '▲' },
  { name: 'Postman', icon: '🔧' },
  { name: 'Illustrator', icon: '✦' },
];

const SkillBar = ({ skill, i }) => (
  <motion.div
    className="skill-item"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: i * 0.08 }}
  >
    <div className="skill-label">
      <span className="skill-icon">{skill.icon}</span>
      <span className="skill-name">{skill.name}</span>
      <span className="skill-percent">{skill.level}%</span>
    </div>
    <div className="skill-track">
      <motion.div
        className="skill-fill"
        style={{ background: `linear-gradient(90deg, ${skill.color}, var(--dusty-rose))` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: i * 0.08 + 0.3, ease: 'easeOut' }}
      />
    </div>
  </motion.div>
);

const Skills = () => {
  return (
    <div className="skills">
      {/* Header */}
      <section className="skills-header">
        <div className="skills-header-bg" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">expertise</p>
            <h1>Skills & <em>Toolbox</em></h1>
            <p className="skills-subtitle">
              The tools, languages, and disciplines I use to bring ideas to life — both beautifully and functionally.
            </p>
          </motion.div>
        </div>
        <div className="skill-deco-1">🌸</div>
        <div className="skill-deco-2">⚡</div>
      </section>

      {/* Skills Sections */}
      <section className="skills-body section">
        <div className="container">
          <div className="skills-grid">

            {/* Creative */}
            <motion.div
              className="skills-column"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="skills-col-header">
                <div className="skills-col-icon creative">🎨</div>
                <div>
                  <h2>Creative</h2>
                  <p>Design & visual arts</p>
                </div>
              </div>
              <div className="skill-list">
                {creativeSkills.map((skill, i) => (
                  <SkillBar key={skill.name} skill={skill} i={i} />
                ))}
              </div>
            </motion.div>

            {/* Technical */}
            <motion.div
              className="skills-column"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="skills-col-header">
                <div className="skills-col-icon technical">💻</div>
                <div>
                  <h2>Technical</h2>
                  <p>Development & engineering</p>
                </div>
              </div>
              <div className="skill-list">
                {technicalSkills.map((skill, i) => (
                  <SkillBar key={skill.name} skill={skill} i={i} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Tools */}
          <motion.div
            className="tools-section"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="section-label">daily drivers</p>
            <h2>Tools I Love</h2>
            <div className="tools-grid">
              {tools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  className="tool-chip glass-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileHover={{ y: -4, scale: 1.05 }}
                >
                  <span className="tool-icon">{tool.icon}</span>
                  <span className="tool-name">{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Fun tagline */}
          <motion.div
            className="skills-tagline glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="tagline-text">
              "I design with intention, code with care, and drink far too much matcha." 🍵
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
