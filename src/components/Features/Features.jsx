import { motion } from 'framer-motion';
import './Features.css';

const features = [
  {
    id: 1,
    tag: 'Strategy',
    title: 'Built for the bold — where vision meets execution.',
    description:
      'We partner with organizations to navigate complexity, align stakeholders, and build strategic frameworks that turn ambition into measurable outcomes.',
    stat: { value: '12+', label: 'Years of strategy' },
    visual: 'strategy',
    reverse: false,
  },
  {
    id: 2,
    tag: 'Brand Identity',
    title: 'Crafting identities that speak before words do.',
    description:
      'From visual language to brand voice, we shape identities that resonate across every touchpoint — creating recognition, trust, and emotional connection.',
    stat: { value: '200+', label: 'Brands shaped' },
    visual: 'brand',
    reverse: true,
  },
  {
    id: 3,
    tag: 'Digital',
    title: 'Digital products designed to delight and perform.',
    description:
      'We design and build digital experiences that marry form with function — balancing aesthetics with usability to create products people genuinely love.',
    stat: { value: '98%', label: 'Client satisfaction' },
    visual: 'digital',
    reverse: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      when: 'beforeChildren',
      staggerChildren: 0.2,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function FeatureVisual({ type }) {
  if (type === 'strategy') {
    return (
      <div className="fv fv--strategy">
        <div className="fv__row">
          <div className="fv__bar fv__bar--full" />
          <span>Market Research</span>
        </div>
        <div className="fv__row">
          <div className="fv__bar fv__bar--three-quarters" />
          <span>Brand Positioning</span>
        </div>
        <div className="fv__row">
          <div className="fv__bar fv__bar--half" />
          <span>Growth Strategy</span>
        </div>
        <div className="fv__row">
          <div className="fv__bar fv__bar--two-thirds" />
          <span>Competitive Analysis</span>
        </div>
        <div className="fv__chart-line" aria-hidden="true">
          <svg viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60 Q50 20 100 40 Q150 60 200 10" stroke="#a8e6be" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <circle cx="200" cy="10" r="4" fill="#a8e6be"/>
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'brand') {
    return (
      <div className="fv fv--brand">
        <div className="fv__color-palette">
          {['#0a0a0a', '#a8e6be', '#f9d5e5', '#d5e8f9', '#f9ead5'].map((c) => (
            <motion.div
              key={c}
              className="fv__swatch"
              style={{ background: c }}
              whileHover={{ scale: 1.15, y: -4 }}
              transition={{ type: 'spring', stiffness: 400 }}
            />
          ))}
        </div>
        <div className="fv__type-preview">
          <div className="fv__type-xl">Aa</div>
          <div className="fv__type-samples">
            <span style={{ fontWeight: 700 }}>Bold</span>
            <span style={{ fontWeight: 400 }}>Regular</span>
            <span style={{ fontWeight: 300, fontStyle: 'italic' }}>Light Italic</span>
          </div>
        </div>
        <div className="fv__logo-box">
          <div className="fv__logo-mark">E</div>
          <span>ELEMENTUM</span>
        </div>
      </div>
    );
  }

  if (type === 'digital') {
    return (
      <div className="fv fv--digital">
        <div className="fv__browser">
          <div className="fv__browser-bar">
            <span className="fv__browser-dot" style={{ background: '#ff5f57' }} />
            <span className="fv__browser-dot" style={{ background: '#febc2e' }} />
            <span className="fv__browser-dot" style={{ background: '#28c840' }} />
            <div className="fv__browser-url">elementum.studio</div>
          </div>
          <div className="fv__browser-content">
            <div className="fv__browser-nav" />
            <div className="fv__browser-hero">
              <div className="fv__browser-h1" />
              <div className="fv__browser-p" />
              <div className="fv__browser-btn" />
            </div>
          </div>
        </div>
        <div className="fv__mobile">
          <div className="fv__mobile-screen">
            <div className="fv__mobile-content">
              <div className="fv__mobile-bar" />
              <div className="fv__mobile-bar fv__mobile-bar--short" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function Features() {
  return (
    <section className="features" id="studio" aria-label="Features section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="features__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="features__eyebrow">
            <span />
            Our Studio
          </div>
          <h2 className="features__title">
            What we{' '}
            <span className="features__title-pill">
              create
            </span>
          </h2>
          <p className="features__subtitle">
            Three disciplines. One studio. Infinite possibilities.
          </p>
        </motion.div>

        {/* Feature Rows */}
        <div className="features__list">
          {features.map((f) => (
            <motion.div
              key={f.id}
              className={`features__item ${f.reverse ? 'features__item--reverse' : ''}`}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Text Side */}
              <motion.div className="features__text" variants={childVariants}>
                <div className="features__tag">{f.tag}</div>
                <h3 className="features__item-title">{f.title}</h3>
                <p className="features__item-desc">{f.description}</p>
                <div className="features__stat">
                  <span className="features__stat-value">{f.stat.value}</span>
                  <span className="features__stat-label">{f.stat.label}</span>
                </div>
                <a href="#contact" className="features__link" id={`feature-link-${f.id}`}>
                  Learn more
                  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </motion.div>

              {/* Visual Side */}
              <motion.div
                className="features__visual-wrap"
                variants={childVariants}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              >
                <div className="features__visual-card">
                  <FeatureVisual type={f.visual} />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
