import { motion } from 'framer-motion';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    quote:
      "Elementum didn't just deliver a brand — they fundamentally transformed how we communicate with our audience. The strategy was clear, the execution was flawless.",
    author: 'Sarah Chen',
    role: 'Chief Marketing Officer',
    company: 'Vertex Technologies',
    avatar: { initials: 'SC', color: '#d5e8f9' },
    rating: 5,
  },
  {
    id: 2,
    quote:
      "Working with Elementum felt like having a creative partner who genuinely cared about our success. They pushed boundaries and delivered beyond expectations.",
    author: 'Marcus Webb',
    role: 'Founder & CEO',
    company: 'Aria Health',
    avatar: { initials: 'MW', color: '#f9d5e5' },
    rating: 5,
  },
  {
    id: 3,
    quote:
      "The digital experience they built for us set a new benchmark in our industry. Thoughtful, intuitive, and beautifully crafted from start to finish.",
    author: 'Priya Sharma',
    role: 'VP of Product',
    company: 'Nexus Platforms',
    avatar: { initials: 'PS', color: '#f9ead5' },
    rating: 5,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function StarRating({ count = 5 }) {
  return (
    <div className="testimonial__stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M8 1l1.854 3.757L14 5.473l-3 2.922.708 4.128L8 10.5l-3.708 2.023L5 8.395 2 5.473l4.146-.716L8 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="faqs" aria-label="Client testimonials">
      {/* Background gradient strip */}
      <div className="testimonials__bg" aria-hidden="true" />

      <div className="container">
        {/* Header */}
        <motion.div
          className="testimonials__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="testimonials__eyebrow">
            <span />
            What clients say
          </div>
          <h2 className="testimonials__title">
            Trusted by those who{' '}
            <em>build</em> the future
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="testimonials__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {testimonials.map((t) => (
            <motion.article
              key={t.id}
              className="testimonial-card"
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              id={`testimonial-${t.id}`}
            >
              <div className="testimonial-card__top">
                <StarRating count={t.rating} />
                <div
                  className="testimonial-card__avatar"
                  style={{ background: t.avatar.color }}
                  aria-hidden="true"
                >
                  {t.avatar.initials}
                </div>
              </div>

              <blockquote className="testimonial-card__quote">
                "{t.quote}"
              </blockquote>

              <footer className="testimonial-card__footer">
                <div className="testimonial-card__author-info">
                  <span className="testimonial-card__author">{t.author}</span>
                  <span className="testimonial-card__role">
                    {t.role} · {t.company}
                  </span>
                </div>
              </footer>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom stat bar */}
        <motion.div
          className="testimonials__stats"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { value: '50+', label: 'Clients served' },
            { value: '98%', label: 'Satisfaction rate' },
            { value: '12+', label: 'Years of expertise' },
            { value: '3×', label: 'Avg. ROI for clients' },
          ].map((stat) => (
            <div key={stat.label} className="testimonials__stat">
              <span className="testimonials__stat-value">{stat.value}</span>
              <span className="testimonials__stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
