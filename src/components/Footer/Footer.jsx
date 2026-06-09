import { useState } from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const footerCols = [
  {
    title: 'Company',
    items: [
      { label: 'Home', href: '#home' },
      { label: 'Studio', href: '#studio' },
      { label: 'Service', href: '#services' },
      { label: 'Blog', href: '#blog' },
    ],
  },
  {
    title: 'Terms & Policies',
    items: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Explore', href: '#' },
      { label: 'Accessibility', href: '#' },
    ],
  },
  {
    title: 'Follow Us',
    items: [
      { label: 'Instagram', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'YouTube', href: '#' },
      { label: 'Twitter / X', href: '#' },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      when: 'beforeChildren',
      staggerChildren: 0.12,
    },
  },
};

const colVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer" id="footer" aria-label="Footer">
      {/* Decorative floating elements */}
      <div className="footer__decor" aria-hidden="true">
        <motion.div
          className="footer__decor-arrow footer__decor-arrow--1"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        >
          →
        </motion.div>
        <motion.div
          className="footer__decor-arrow footer__decor-arrow--2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut', delay: 0.5 }}
        >
          →
        </motion.div>
      </div>

      <div className="container">
        {/* CTA Block */}
        <motion.div
          className="footer__cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="footer__cta-text">
            <h2 className="footer__cta-title">
              Let's build something
              <br />
              <em>extraordinary</em> together.
            </h2>
            <p className="footer__cta-desc">
              Whether you're launching a new venture or transforming an existing brand,
              we're here to make it unforgettable.
            </p>
          </div>

          <div className="footer__cta-actions">
            <a href="mailto:hello@elementum.studio" className="footer__cta-btn" id="footer-email-btn">
              hello@elementum.studio
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            {/* Newsletter */}
            <form
              className="footer__newsletter"
              onSubmit={handleSubmit}
              aria-label="Newsletter signup"
            >
              {submitted ? (
                <motion.div
                  className="footer__newsletter-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <span>✓</span> You're on the list!
                </motion.div>
              ) : (
                <>
                  <input
                    type="email"
                    className="footer__newsletter-input"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email address for newsletter"
                    id="footer-newsletter-email"
                  />
                  <button
                    type="submit"
                    className="footer__newsletter-btn"
                    id="footer-newsletter-submit"
                  >
                    Subscribe
                  </button>
                </>
              )}
            </form>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="footer__divider" aria-hidden="true" />

        {/* Links Grid */}
        <motion.div
          className="footer__links"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Logo col */}
          <motion.div className="footer__brand" variants={colVariants}>
            <a href="#home" className="footer__logo">
              <span className="footer__logo-dot" />
              ELEMENTUM
            </a>
            <p className="footer__brand-desc">
              A creative studio for thinkers & makers. Building meaningful experiences since 2019.
            </p>
            <div className="footer__brand-location">
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="8" cy="6.5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 14c3-4 5-6.5 5-7.5a5 5 0 1 0-10 0C3 7.5 5 10 8 14z" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              New York · London · Remote
            </div>
          </motion.div>

          {/* Link Columns */}
          {footerCols.map((col) => (
            <motion.div key={col.title} className="footer__col" variants={colVariants}>
              <h3 className="footer__col-title">{col.title}</h3>
              <ul className="footer__col-list">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="footer__col-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__bottom-copy">
            © {new Date().getFullYear()} Elementum Studio. All rights reserved.
          </p>
          <p className="footer__bottom-note">
            Crafted with care · Figma to React
          </p>
        </div>
      </div>
    </footer>
  );
}
