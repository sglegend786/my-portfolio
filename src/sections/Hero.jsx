export default function Hero() {
  return (
    <div style={styles.hero}>
      <p style={styles.badge}>👋 Hello, I'm</p>

      <h1 style={styles.name}>Shubham Goel</h1>

      <h2 style={styles.role}>
        Frontend Developer • ML Enthusiast • Problem Solver
      </h2>

      <p style={styles.desc}>
        I build modern web apps using React and work on Machine Learning projects
        like prediction systems and AI models.
      </p>

      <div style={styles.buttons}>
        <a href="#projects" style={styles.primaryBtn}>
          View Projects
        </a>

        <a href="#contact" style={styles.secondaryBtn}>
          Contact Me
        </a>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    color: "white",
    textAlign: "center",
    padding: "140px 20px 80px",
  },

  badge: {
    fontSize: "14px",
    opacity: 0.8,
  },

  name: {
    fontSize: "52px",
    margin: "10px 0",
    fontWeight: "bold",
    background: "linear-gradient(90deg, #38bdf8, #a855f7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  role: {
    fontSize: "18px",
    opacity: 0.9,
    marginBottom: "15px",
  },

  desc: {
    fontSize: "16px",
    opacity: 0.7,
    maxWidth: "600px",
    margin: "0 auto 30px",
  },

  buttons: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  primaryBtn: {
    padding: "10px 20px",
    background: "#38bdf8",
    color: "black",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  secondaryBtn: {
    padding: "10px 20px",
    border: "1px solid #38bdf8",
    color: "#38bdf8",
    borderRadius: "8px",
    textDecoration: "none",
  },
};