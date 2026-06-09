import { motion } from 'framer-motion';
import './Hero.css';

const avatars = [
  { id: 1, initials: 'AK', color: '#f9d5e5' },
  { id: 2, initials: 'BL', color: '#d5e8f9' },
  { id: 3, initials: 'CM', color: '#f9ead5' },
  { id: 4, initials: 'DR', color: '#e8d5f9' },
  { id: 5, initials: 'ES', color: '#d5f9e8' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="hero" id="home" aria-label="Hero section">
      {/* Decorative background blob */}
      <div className="hero__blob" aria-hidden="true">
        <div className="hero__blob-inner" />
      </div>

      {/* Decorative arrows */}
      <div className="hero__decor hero__decor--tl" aria-hidden="true">→</div>
      <div className="hero__decor hero__decor--br" aria-hidden="true">→</div>

      <div className="container">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow tag */}
          <motion.div className="hero__eyebrow" variants={itemVariants}>
            <span className="hero__eyebrow-dot" />
            Creative Studio · Est. 2019
          </motion.div>

          {/* Headline */}
          <motion.h1 className="hero__title" variants={itemVariants}>
            The{' '}
            <span className="hero__title-highlight">
              thinkers
              <svg className="hero__underline-svg" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M2 9C50 3 100 2 198 9" stroke="#a8e6be" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
            {' '}&{' '}
            <em className="hero__title-em">makers</em>
          </motion.h1>

          {/* Subtitle */}
          <motion.p className="hero__subtitle" variants={itemVariants}>
            We craft purposeful digital experiences, bold brand strategies,
            and meaningful campaigns for those who dare to think differently.
          </motion.p>

          {/* CTA Row */}
          <motion.div className="hero__actions" variants={itemVariants}>
            <a href="#studio" className="hero__btn-primary" id="hero-cta-explore">
              Explore our work
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#services" className="hero__btn-secondary" id="hero-cta-services">
              Our services
            </a>
          </motion.div>

          {/* Social proof — Avatars */}
          <motion.div className="hero__social-proof" variants={itemVariants}>
            <div className="hero__avatars" role="img" aria-label="Our team and clients">
              {avatars.map((a, i) => (
                <motion.div
                  key={a.id}
                  className="hero__avatar"
                  style={{ background: a.color, zIndex: avatars.length - i }}
                  whileHover={{ y: -4, scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {a.initials}
                </motion.div>
              ))}
            </div>
            <div className="hero__social-text">
              <span className="hero__social-count">50+</span>
              <span className="hero__social-label">happy clients worldwide</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Image / Visual */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="hero__visual-card">
            <div className="hero__visual-inner">
              {/* Abstract visual composition */}
              <div className="hero__visual-ring hero__visual-ring--lg" />
              <div className="hero__visual-ring hero__visual-ring--md" />
              <div className="hero__visual-ring hero__visual-ring--sm" />
              <div className="hero__visual-center">
                <span>E</span>
              </div>
            </div>
            {/* Floating tag cards */}
            <motion.div
              className="hero__float-tag hero__float-tag--top"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <span className="hero__float-dot" />
              Strategy & Branding
            </motion.div>
            <motion.div
              className="hero__float-tag hero__float-tag--bottom"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
            >
              <span className="hero__float-dot hero__float-dot--green" />
              Digital Experiences
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-hidden="true"
      >
        <motion.div
          className="hero__scroll-dot"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
