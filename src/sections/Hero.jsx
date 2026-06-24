import profile from "../assets/shubham.jpg";

export default function Hero() {
  return (
    <div style={styles.wrapper} className="fade-in">
      {/* GLOW BACKGROUND */}
      <div style={styles.glow}></div>

      <p style={styles.availability}>🟢 Available for Internships</p>

      {/* PROFILE IMAGE */}
      <img
        src={profile}
        alt="Shubham Goel"
        style={styles.image}
        className="card-3d"
      />

      <p style={styles.badge}>👋 Hello, I'm</p>

      <h1 style={styles.name}>Shubham Goel</h1>

      <h2 style={styles.role}>
        Computer Science Student • Full Stack Developer • ML Enthusiast
      </h2>

      <p style={styles.desc}>
        I am a B.Tech Computer Science student passionate about building
        scalable web applications and AI-powered solutions using React and Machine Learning.
      </p>

      <div style={styles.buttons}>
        <a href="#projects" style={styles.primaryBtn}>View Projects</a>
        <a href="/resume.pdf" download style={styles.resumeBtn}>Download Resume</a>
        <a href="#contact" style={styles.secondaryBtn}>Contact Me</a>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: "relative",
    color: "white",
    textAlign: "center",
    padding: "180px 20px 120px",
    maxWidth: "900px",
    margin: "0 auto",
    overflow: "hidden",
  },

  glow: {
    position: "absolute",
    top: "-150px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "500px",
    height: "500px",
    background:
      "radial-gradient(circle, rgba(56,189,248,0.25), transparent 60%)",
    filter: "blur(90px)",
    zIndex: 0,
    animation: "floatGlow 6s ease-in-out infinite alternate",
  },

  availability: {
    display: "inline-block",
    background: "rgba(34, 197, 94, 0.15)",
    color: "#22c55e",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    marginBottom: "20px",
    border: "1px solid rgba(34, 197, 94, 0.3)",
    position: "relative",
    zIndex: 1,
  },

  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    margin: "25px 0",
    border: "3px solid #38bdf8",
    boxShadow: "0 0 30px rgba(56,189,248,0.5)",
    position: "relative",
    zIndex: 1,
  },

  badge: {
    fontSize: "14px",
    opacity: 0.8,
    marginBottom: "10px",
    position: "relative",
    zIndex: 1,
  },

  name: {
    fontSize: "60px",
    margin: "15px 0",
    fontWeight: "bold",
    lineHeight: "1.2",
    padding: "6px 0",

    background: "linear-gradient(90deg, #38bdf8, #a855f7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",

    position: "relative",
    zIndex: 1,
  },

  role: {
    fontSize: "20px",
    marginBottom: "20px",
    lineHeight: "1.4",
    fontWeight: "500",
    color: "#e2e8f0",
    position: "relative",
    zIndex: 1,
  },

  desc: {
    fontSize: "16px",
    opacity: 0.75,
    maxWidth: "650px",
    margin: "0 auto 35px",
    lineHeight: "1.6",
    position: "relative",
    zIndex: 1,
  },

  buttons: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
    position: "relative",
    zIndex: 1,
  },

  primaryBtn: {
    padding: "12px 22px",
    background: "#38bdf8",
    color: "black",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  resumeBtn: {
    padding: "12px 22px",
    background: "linear-gradient(90deg, #38bdf8, #a855f7)",
    color: "white",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  secondaryBtn: {
    padding: "12px 22px",
    border: "1px solid #38bdf8",
    color: "#38bdf8",
    borderRadius: "10px",
    textDecoration: "none",
  },
};