import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <motion.div
          className="about__image-wrap"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <img
            className="about__image"
            src="/profile.jpeg"
            alt="Himanshu Kumar profile"
          />
        </motion.div>

        <motion.div
          className="about__content"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <p className="section__label">About Me</p>
          <h2>Engineering student with a strong base in DSA and real-world product building.</h2>
          <p>
            I am an enthusiastic and detail-oriented Computer Science student at
            Chandigarh University with a strong foundation in data structures,
            algorithms, and logic building. I enjoy turning ideas into working
            products that are both useful and reliable.
          </p>
          <p>
            Along with hands-on web development experience, I am also exploring
            data engineering and team-based software development practices,
            including Agile workflows and collaborative delivery.
          </p>

          <div className="about__highlights">
            <article>
              <h3>Core Skills</h3>
              <p>C++, Java, Python, JavaScript, React.js, Node.js, Flask, SQL.</p>
            </article>
            <article>
              <h3>Interests</h3>
              <p>Problem solving, data engineering, full-stack apps, and teamwork.</p>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
