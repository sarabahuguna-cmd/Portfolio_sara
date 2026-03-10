import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import axios from 'axios';
import './Projects.css';

const CATEGORIES = ['all', 'creative', 'technical', 'both'];

const fallbackProjects = [
  { _id: '1', title: 'Bloom — Brand Identity', description: 'A full brand identity system for a sustainable floral boutique, including logo, palette, and collateral.', category: 'creative', tags: ['Branding', 'Illustrator', 'Typography'], githubUrl: '', liveUrl: '', year: '2024', icon: '🌸' },
  { _id: '2', title: 'Velvet — E-Commerce Platform', description: 'A full-stack MERN e-commerce platform with a cozy aesthetic, JWT auth, and Stripe payments.', category: 'technical', tags: ['React', 'Node.js', 'MongoDB', 'Stripe'], githubUrl: 'https://github.com', liveUrl: '', year: '2024', icon: '💻' },
  { _id: '3', title: 'Reverie — Photo Journal App', description: 'A React + Firebase photo journaling app with mood tracking, tags, and aesthetic UI.', category: 'both', tags: ['React', 'Firebase', 'Photography'], githubUrl: 'https://github.com', liveUrl: '', year: '2023', icon: '📷' },
  { _id: '4', title: 'Coterie — Digital Zine', description: 'A digital arts & culture zine website built with Next.js and a Sanity CMS backend.', category: 'both', tags: ['Next.js', 'Sanity CMS', 'Editorial Design'], githubUrl: 'https://github.com', liveUrl: '', year: '2024', icon: '📖' },
  { _id: '5', title: 'Petal — UI Component Library', description: 'A custom React component library with soft, aesthetic design tokens and Storybook docs.', category: 'technical', tags: ['React', 'Storybook', 'CSS Variables'], githubUrl: 'https://github.com', liveUrl: '', year: '2023', icon: '🌷' },
  { _id: '6', title: 'Luminary — Illustration Series', description: 'A digital illustration series exploring the intersection of nature, technology, and femininity.', category: 'creative', tags: ['Procreate', 'Digital Art', 'Character Design'], githubUrl: '', liveUrl: '', year: '2024', icon: '🎨' },
];

const projectColors = {
  creative: 'var(--blush)',
  technical: 'var(--lavender)',
  both: 'var(--sage)',
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [projects, setProjects] = useState(fallbackProjects);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/projects');
        if (res.data.length > 0) setProjects(res.data);
      } catch {
        // Use fallback data
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="projects">
      {/* Header */}
      <section className="projects-header">
        <div className="projects-header-bg" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">my work</p>
            <h1>Projects & <em>Experiments</em></h1>
            <p className="projects-subtitle">
              A collection of things I've designed, built, or both — blending creativity with code.
            </p>
          </motion.div>
        </div>

        {/* Floating decos */}
        <div className="proj-deco proj-deco-1">🌸</div>
        <div className="proj-deco proj-deco-2">✦</div>
        <div className="proj-deco proj-deco-3">💻</div>
      </section>

      {/* Filters */}
      <section className="projects-body section">
        <div className="container">
          <motion.div
            className="filter-tabs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat === 'all' ? '✦ All' : cat === 'creative' ? '🎨 Creative' : cat === 'technical' ? '💻 Technical' : '🌸 Both'}
              </button>
            ))}
          </motion.div>

          {/* Project Grid */}
          <motion.div layout className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="project-card glass-card"
                >
                  <div
                    className="project-card-header"
                    style={{ background: `${projectColors[project.category] || 'var(--blush)'}40` }}
                  >
                    <div className="project-icon">
                      {project.icon || (project.category === 'creative' ? '🎨' : project.category === 'technical' ? '💻' : '🌸')}
                    </div>
                    <span className={`project-badge badge-${project.category}`}>
                      {project.category}
                    </span>
                  </div>

                  <div className="project-card-body">
                    <div className="project-year">{project.year}</div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                          <FiGithub /> Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link project-link-live">
                          <FiExternalLink /> Live
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <span>🌸</span>
              <p>No projects in this category yet — check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;
