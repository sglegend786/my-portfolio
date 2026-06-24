function About() {
  return (
    <div style={styles.wrapper} id="about" className="fade-in">
      <h2 style={styles.heading}>About Me</h2>

      <div style={styles.card} className="card-3d">
        <p style={styles.text}>
          I am <b>Shubham Goel</b>, a Computer Science undergraduate specializing in
          <b> Full Stack Development</b> and <b>Machine Learning</b>.
        </p>

        <p style={styles.text}>
          I focus on building scalable, real-world applications using technologies like
          <b> React, Python, and ML frameworks</b>. My work includes prediction systems,
          AI-based solutions, and responsive web applications.
        </p>

        <p style={styles.text}>
          I enjoy solving complex problems and transforming ideas into functional,
          user-friendly digital products with clean architecture and modern UI.
        </p>

       <div style={styles.highlights}>
  <div style={styles.item} className="badge-anim">
    🚀 Full Stack Development
  </div>

  <div style={styles.item} className="badge-anim">
    🤖 Machine Learning Systems
  </div>

  <div style={styles.item} className="badge-anim">
    ⚡ Problem Solving & DSA
  </div>
</div>
        <p style={styles.goal}>
          <b>Career Goal:</b> To grow as a software engineer and contribute to impactful
          technology products at scale.
        </p>
      </div>
    </div>
  );
}

export default About;

const styles = {
  wrapper: {
    color: "white",
    padding: "100px 20px",
    textAlign: "center",
    maxWidth: "900px",
    margin: "0 auto",
  },

  heading: {
    fontSize: "40px",
    marginBottom: "25px",
    fontWeight: "700",
    color: "#38bdf8",
    letterSpacing: "-0.5px",
  },

  card: {
    padding: "28px",
    borderRadius: "18px",

    background:
      "linear-gradient(145deg, rgba(56,189,248,0.08), rgba(168,85,247,0.05))",

    border: "1px solid rgba(56,189,248,0.25)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    transition: "0.3s ease",
  },

  text: {
    fontSize: "15px",
    lineHeight: "1.75",
    opacity: 0.9,
    marginBottom: "16px",
  },

  highlights: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "10px",
    margin: "20px 0",
  },

  item: {
    padding: "8px 12px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "500",

    background: "rgba(56,189,248,0.12)",
    border: "1px solid rgba(56,189,248,0.3)",
    color: "#38bdf8",
  },

  goal: {
    marginTop: "10px",
    fontSize: "14px",
    opacity: 0.85,
    lineHeight: "1.6",
  },
};