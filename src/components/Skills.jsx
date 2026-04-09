import { motion } from "framer-motion";

export default function Skills({ skills }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-heading">
          <p className="section__label">Skills</p>
          <h2>Technologies I use to design, build, and ship products.</h2>
        </div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <motion.article
              key={group.category}
              className="skills-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08 }}
            >
              <h3>{group.category}</h3>
              <div className="skills-list">
                {group.items.map((skill) => (
                  <div key={skill.name} className="skill-row">
                    <div className="skill-row__label">
                      <p>{skill.name}</p>
                    </div>
                    <div className="skill-row__bar">
                      <span style={{ width: `${skill.level}%` }} />
                    </div>
                    <strong>{skill.level}%</strong>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
