import { useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function Projects({ projects }) {
  const [selectedTech, setSelectedTech] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const technologies = useMemo(() => {
    const tags = projects.flatMap((project) => project.techStack);
    return ["All", ...new Set(tags)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTech =
        selectedTech === "All" || project.techStack.includes(selectedTech);
      const query = searchTerm.trim().toLowerCase();
      const matchesQuery =
        query.length === 0 ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.techStack.join(" ").toLowerCase().includes(query);

      return matchesTech && matchesQuery;
    });
  }, [projects, searchTerm, selectedTech]);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="projects__header">
          <div className="section-heading">
            <p className="section__label">Projects</p>
            <h2>Projects that reflect my approach to full-stack development and problem solving.</h2>
          </div>

          <div className="projects__controls">
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
            />
          </div>
        </div>

        <div className="filter-pills">
          {technologies.map((technology) => (
            <button
              key={technology}
              className={selectedTech === technology ? "is-active" : ""}
              onClick={() => setSelectedTech(technology)}
            >
              {technology}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="project-card__top">
                <p>{project.category}</p>
                <span>{project.year}</span>
              </div>
              <div className="project-card__body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card__stack">
                  {project.techStack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="project-card__links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>No projects matched this filter. Try another technology or search term.</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
