import { motion } from 'framer-motion';
import './Services.css';

const services = [
  {
    id: '01',
    category: 'Office of multiple\ninterest content',
    title: 'Collaborative & partnership',
    tags: ['Strategy', 'Consulting', 'Operations'],
  },
  {
    id: '02',
    category: 'The hanger US Air force\ndigital experimental',
    title: 'We talk about our weight',
    tags: ['Branding', 'Campaign', 'Identity'],
  },
  {
    id: '03',
    category: 'Delta faucet content,\nsocial, digital',
    title: 'Piloting digital confidence',
    tags: ['Digital', 'Social', 'UX Design'],
  },
];

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.15,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

export default function Services() {
  return (
    <section className="services" id="services" aria-label="Services section">
      <div className="container">
        {/* Header */}
        <motion.div
          className="services__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h2 className="services__title">
            What we{' '}
            <span className="services__title-pill">
              <span className="services__title-pill-bg" aria-hidden="true" />
              do
            </span>
          </h2>
          <p className="services__subtitle">
            A track record of meaningful work across industries.
          </p>
        </motion.div>

        {/* Service Rows */}
        <motion.div
          className="services__list"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((s) => (
            <motion.div
              key={s.id}
              className="services__row"
              variants={rowVariants}
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              id={`service-row-${s.id}`}
            >
              <div className="services__row-number" aria-hidden="true">
                {s.id}
              </div>

              <div className="services__row-category">
                {s.category.split('\n').map((line, i) => (
                  <span key={i} className="services__row-cat-line">
                    {line}
                  </span>
                ))}
              </div>

              <div className="services__row-main">
                <h3 className="services__row-title">{s.title}</h3>
                <div className="services__row-tags" aria-label="Service categories">
                  {s.tags.map((tag) => (
                    <span key={tag} className="services__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <motion.a
                href="#contact"
                className="services__row-arrow"
                whileHover={{ scale: 1.1, rotate: -45 }}
                transition={{ type: 'spring', stiffness: 400 }}
                aria-label={`Learn more about ${s.title}`}
                id={`service-cta-${s.id}`}
              >
                →
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="services__cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
        >
          <p className="services__cta-text">
            Ready to start something meaningful?
          </p>
          <a href="#contact" className="services__cta-btn" id="services-cta-btn">
            Let's talk
            <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
