function About() {
  return (
    <div style={styles.wrapper} id="about">
      <h2 style={styles.heading}>About Me</h2>

      <div style={styles.card}>
        <p style={styles.text}>
          Hi, I'm <b>Shubham Goel</b>, a B.Tech Computer Science student passionate about
          Artificial Intelligence, Machine Learning, and Full Stack Development.
        </p>

        <p style={styles.text}>
          I enjoy building real-world projects like prediction systems, web applications,
          and AI-based solutions using Python, React, and modern ML libraries.
        </p>

        <p style={styles.text}>
          My goal is to become a skilled software engineer and contribute to impactful
          tech products that solve real problems.
        </p>
      </div>
    </div>
  );
}

export default About;

const styles = {
  wrapper: {
    color: "white",
    padding: "90px 20px",
    textAlign: "center",
    maxWidth: "900px",
    margin: "0 auto",
  },

  heading: {
    fontSize: "36px",
    marginBottom: "25px",
    fontWeight: "bold",
    color: "#38bdf8", // 🔥 FIXED (no black heading issue)
  },

  card: {
    padding: "25px",
    borderRadius: "16px",

    background: "linear-gradient(145deg, rgba(56,189,248,0.08), rgba(168,85,247,0.05))",
    border: "1px solid rgba(56,189,248,0.2)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 0 20px rgba(56,189,248,0.05)",
  },

  text: {
    fontSize: "15px",
    lineHeight: "1.7",
    opacity: 0.85,
    marginBottom: "15px",
  },
};