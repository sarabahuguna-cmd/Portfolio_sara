import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiSend, FiGithub, FiInstagram, FiLinkedin, FiTwitter } from 'react-icons/fi';
import axios from 'axios';
import './Contact.css';

const socialLinks = [
  { href: 'https://github.com', icon: <FiGithub />, label: 'GitHub', handle: '@sarakodes' },
  { href: 'https://instagram.com', icon: <FiInstagram />, label: 'Instagram', handle: '@saraesthetic' },
  { href: 'https://linkedin.com', icon: <FiLinkedin />, label: 'LinkedIn', handle: 'sara-k' },
  { href: 'https://twitter.com', icon: <FiTwitter />, label: 'Twitter', handle: '@sarabuilds' },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setStatus('sending');
    try {
      await axios.post('http://localhost:5000/api/contact', form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="contact">
      {/* Header */}
      <section className="contact-header">
        <div className="contact-header-bg" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">get in touch</p>
            <h1>Let's <em>Connect</em></h1>
            <p className="contact-subtitle">
              Have a project idea, collaboration, or just want to say hi? My inbox is always open 💌
            </p>
          </motion.div>
        </div>
        <div className="contact-deco-1">💌</div>
        <div className="contact-deco-2">✦</div>
        <div className="contact-deco-3">🌸</div>
      </section>

      <section className="contact-body section">
        <div className="container contact-grid">

          {/* Info Side */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="contact-email-card glass-card">
              <div className="email-icon"><FiMail /></div>
              <p className="email-label">Email me directly</p>
              <a href="mailto:sara@example.com" className="email-link">sara@example.com</a>
            </div>

            <div className="contact-availability glass-card">
              <div className="avail-dot" />
              <div>
                <p className="avail-title">Available for freelance</p>
                <p className="avail-sub">Based in Mumbai · Open to remote work 🌍</p>
              </div>
            </div>

            <div className="socials-list">
              <p className="socials-label">Find me on</p>
              {socialLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-row"
                >
                  <div className="social-icon-box">{link.icon}</div>
                  <div>
                    <p className="social-name">{link.label}</p>
                    <p className="social-handle">{link.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
              <h2>Send a message</h2>
              <p className="form-intro">I typically respond within 24–48 hours ✨</p>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  className={errors.subject ? 'error' : ''}
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or just say hi! 🌸"
                  value={form.message}
                  onChange={handleChange}
                  className={errors.message ? 'error' : ''}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <><span className="spinner" />Sending...</>
                ) : (
                  <><FiSend /> Send message</>
                )}
              </button>

              {status === 'success' && (
                <motion.div
                  className="form-feedback success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  🌸 Message received! I'll get back to you soon.
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  className="form-feedback error-msg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Something went wrong. Please try emailing me directly!
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
