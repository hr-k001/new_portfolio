import { motion } from "framer-motion";

export default function Timeline({ items }) {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-heading">
          <p className="section__label">Experience</p>
          <h2>A snapshot of the teams, products, and learning moments behind my work.</h2>
        </div>

        <div className="timeline">
          {items.map((item, index) => (
            <motion.article
              key={`${item.title}-${item.period}`}
              className="timeline__item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="timeline__dot" />
              <div className="timeline__content">
                <div className="timeline__header">
                  <span className="timeline__period">{item.period}</span>
                  <h3>{item.title}</h3>
                </div>
                <p className="timeline__subtitle">{item.organization}</p>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
