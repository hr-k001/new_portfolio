import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import ScrollProgress from "./components/ScrollProgress";
import projectsData from "./data/projects";
import skillsData from "./data/skills";
import educationData from "./data/education";
import experienceData from "./data/experience";
import "./styles/app.css";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const accentThemes = [
  { name: "Coral", value: "coral" },
  { name: "Sky", value: "sky" },
  { name: "Mint", value: "mint" },
];

export default function App() {
  const [themeMode, setThemeMode] = useState("dark");
  const [accent, setAccent] = useState("coral");
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const storedTheme = localStorage.getItem("portfolio-theme");
    const storedAccent = localStorage.getItem("portfolio-accent");

    if (storedTheme) {
      setThemeMode(storedTheme);
    }

    if (storedAccent) {
      setAccent(storedAccent);
    }

    const timer = setTimeout(() => {
      setProjects(projectsData);
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
    localStorage.setItem("portfolio-theme", themeMode);
  }, [themeMode]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    localStorage.setItem("portfolio-accent", accent);
  }, [accent]);

  const featuredStats = useMemo(
    () => [
      { value: "2026", label: "Graduation Year" },
      { value: "3", label: "Highlighted Projects" },
      { value: "8.3", label: "Current CGPA" },
    ],
    []
  );

  return (
    <div className="app-shell">
      <ScrollProgress />
      <Navbar
        links={navLinks}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        accent={accent}
        accentThemes={accentThemes}
        onAccentChange={setAccent}
      />

      <main>
        <Hero stats={featuredStats} />
        <About />
        <Skills skills={skillsData} />
        <AnimatePresence mode="wait">
          <Projects projects={projects} />
        </AnimatePresence>
        <Timeline
          id="education"
          label="Education"
          title="The academic foundation that shaped how I learn, build, and solve problems."
          items={educationData}
        />
        <Timeline
          id="experience"
          label="Experience"
          title="The roles and hands-on work that are shaping my software engineering journey."
          items={experienceData}
        />
        <Contact />
      </main>
    </div>
  );
}
