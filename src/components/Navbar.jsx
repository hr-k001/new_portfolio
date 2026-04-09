import { useEffect, useState } from "react";

export default function Navbar({
  links,
  themeMode,
  setThemeMode,
  accent,
  accentThemes,
  onAccentChange,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [links]);

  const handleNavClick = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <button className="navbar__brand" onClick={() => handleNavClick("#hero")}>
          <span className="navbar__brand-mark">DP</span>
          <span>Developer Portfolio Dashboard</span>
        </button>

        <nav className={`navbar__nav ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <button
              key={link.href}
              className={activeSection === link.href ? "is-active" : ""}
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="navbar__controls">
          <div className="theme-switcher" aria-label="Theme color switcher">
            {accentThemes.map((theme) => (
              <button
                key={theme.value}
                className={accent === theme.value ? "is-selected" : ""}
                onClick={() => onAccentChange(theme.value)}
                aria-label={`Switch accent to ${theme.name}`}
              />
            ))}
          </div>

          <button
            className="mode-toggle"
            onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")}
            aria-label="Toggle theme mode"
          >
            {themeMode === "dark" ? "Light" : "Dark"}
          </button>

          <button
            className="navbar__menu-toggle"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
