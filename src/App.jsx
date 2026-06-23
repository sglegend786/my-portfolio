import { useState, useEffect } from "react";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

export default function App() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "projects", "skills", "about", "contact"];

      for (let id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top < 250 && top > -250) {
            setActive(id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navStyle = (id) => ({
    color: active === id ? "#38bdf8" : "white",
    textDecoration: "none",
    fontWeight: active === id ? "bold" : "normal",
    cursor: "pointer",
  });

  return (
    <>
      {/* NAVBAR */}
      <nav style={styles.nav}>
        <div style={styles.logo}>Portfolio</div>

        <div style={{ display: open ? "flex" : "none", gap: "20px" }}>
          <a href="#home" style={navStyle("home")}>Home</a>
          <a href="#projects" style={navStyle("projects")}>Projects</a>
          <a href="#skills" style={navStyle("skills")}>Skills</a>
          <a href="#about" style={navStyle("about")}>About</a>
          <a href="#contact" style={navStyle("contact")}>Contact</a>
        </div>

        <div
          style={styles.hamburger}
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>
      </nav>

      {/* SECTIONS */}
      <section id="home"><Hero /></section>
      <section id="projects"><Projects /></section>
      <section id="skills"><Skills /></section>

      <section id="about" style={styles.section}>
        <h2>About Me</h2>
        <p>I am a BTech student passionate about AI & Web Dev.</p>
      </section>

      <section id="contact" style={styles.section}>
        <h2>Contact</h2>
        <p>Email: yourmail@gmail.com</p>
      </section>
    </>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 25px",
    background: "rgba(15, 23, 42, 0.85)",
    backdropFilter: "blur(10px)",
    zIndex: 1000,
  },

  logo: {
    color: "#38bdf8",
    fontWeight: "bold",
  },

  hamburger: {
    color: "white",
    fontSize: "24px",
    cursor: "pointer",
  },

  section: {
    color: "white",
    padding: "80px 40px",
    textAlign: "center",
  },
};