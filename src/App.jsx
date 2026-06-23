import { useState, useEffect } from "react";

import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import About from "./sections/About";
import Contact from "./sections/Contact";

export default function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "projects", "skills", "about", "contact"];

      sections.forEach((id) => {
        const el = document.getElementById(id);

        if (el) {
          const top = el.getBoundingClientRect().top;

          if (top < 250 && top > -250) {
            setActive(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navStyle = (id) => ({
    padding: "8px 14px",
    borderRadius: "999px",
    color: active === id ? "#0f172a" : "#e2e8f0",
    background:
      active === id
        ? "linear-gradient(90deg, #38bdf8, #a855f7)"
        : "transparent",
    textDecoration: "none",
    fontWeight: active === id ? "600" : "400",
    transition: "0.3s",
  });

  return (
    <div style={styles.app}>
      {/* BACKGROUND GLOW */}
      <div style={styles.glow}></div>

      {/* NAVBAR */}
      <nav style={styles.nav}>
        <div style={styles.logo}>Shubham.dev</div>

        <div style={styles.links}>
          <a href="#home" style={navStyle("home")}>Home</a>
          <a href="#projects" style={navStyle("projects")}>Projects</a>
          <a href="#skills" style={navStyle("skills")}>Skills</a>
          <a href="#about" style={navStyle("about")}>About</a>
          <a href="#contact" style={navStyle("contact")}>Contact</a>
        </div>
      </nav>

      {/* SECTIONS */}
      <section id="home" style={styles.section}>
        <Hero />
      </section>

      <section id="projects" style={styles.section}>
        <Projects />
      </section>

      <section id="skills" style={styles.section}>
        <Skills />
      </section>

      <section id="about" style={styles.section}>
        <About />
      </section>

      <section id="contact" style={styles.section}>
        <Contact />
      </section>
    </div>
  );
}

const styles = {
  app: {
    background: "#0a0f1c",
    minHeight: "100vh",
    color: "white",
    scrollBehavior: "smooth",
    position: "relative",
    overflowX: "hidden",
  },

  glow: {
    position: "absolute",
    top: "-200px",
    left: "-200px",
    width: "400px",
    height: "400px",
    background: "radial-gradient(circle, rgba(56,189,248,0.25), transparent 60%)",
    filter: "blur(80px)",
    zIndex: 0,
  },

  nav: {
    position: "fixed",
    top: 0,
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 28px",
    background: "rgba(10, 15, 28, 0.6)",
    backdropFilter: "blur(14px)",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    zIndex: 1000,
  },

  logo: {
    color: "#38bdf8",
    fontWeight: "700",
    fontSize: "18px",
    letterSpacing: "0.5px",
  },

  links: {
    display: "flex",
    gap: "12px",
  },

  section: {
    paddingTop: "120px",
    paddingBottom: "80px",
  },
};