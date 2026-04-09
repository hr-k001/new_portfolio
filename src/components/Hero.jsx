import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const typingWords = ["Developer", "Problem Solver", "Learner"];

export default function Hero({ stats }) {
  const [displayedText, setDisplayedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typingWords[wordIndex];
    const step = isDeleting ? 60 : 110;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = currentWord.slice(0, displayedText.length + 1);
        setDisplayedText(next);

        if (next === currentWord) {
          setTimeout(() => setIsDeleting(true), 900);
        }
      } else {
        const next = currentWord.slice(0, displayedText.length - 1);
        setDisplayedText(next);

        if (next.length === 0) {
          setIsDeleting(false);
          setWordIndex((current) => (current + 1) % typingWords.length);
        }
      }
    }, step);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, wordIndex]);

  const scrollTo = (selector) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="hero section" id="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Hi, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Himanshu Kumar
          </motion.h1>

          <motion.h2
            className="hero__role"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Computer Science Engineering student focused on full-stack development,
            data engineering, and problem solving.
          </motion.h2>

          <motion.div
            className="hero__typing"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span>{displayedText}</span>
            <span className="hero__cursor" />
          </motion.div>

          <motion.p
            className="hero__summary"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            I enjoy building efficient solutions with strong logic, clean user
            experiences, and practical engineering discipline shaped by DSA,
            web development, and collaborative delivery.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <button className="button button--primary" onClick={() => scrollTo("#projects")}>
              View Projects
            </button>
            <button className="button button--ghost" onClick={() => scrollTo("#contact")}>
              Contact Me
            </button>
            <a className="button button--secondary" href="/resume.pdf" download>
              Download Resume
            </a>
          </motion.div>
        </div>

        <motion.aside
          className="hero__panel"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          <div className="hero__panel-glow" />
          <div className="hero__panel-card">
            <p className="hero__panel-title">Current Focus</p>
            <ul>
              <li>React and Node.js application development</li>
              <li>Data engineering and API-driven workflows</li>
              <li>DSA, problem solving, and scalable solutions</li>
            </ul>
          </div>
          <div className="hero__stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
