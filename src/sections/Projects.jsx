export default function Projects() {
  const projects = [
    {
      title: "Student Performance Predictor",
      desc:
        "Interactive ML web application that predicts student performance based on study hours, attendance, and previous scores. Includes analytics dashboard, prediction history, and PDF report generation.",
      tech: "Python • Scikit-learn • Streamlit • SQLite",
      link: "https://studentperformanceprediction-s6kfvq3zbyaq4vvdax7p83.streamlit.app/",
    },
    {
      title: "Loan Approval Prediction",
      desc:
        "Machine learning system that analyzes applicant data and predicts loan approval decisions using classification algorithms.",
      tech: "Python • Pandas • Machine Learning • Streamlit",
      link: "https://loan-approval-prediction-b4tgqwrhxdc2znf3duyhf3.streamlit.app/",
    },
  ];

  return (
    <div style={styles.wrapper} id="projects">
      <h2 style={styles.heading}>Projects</h2>

      <p style={styles.subtext}>
        Machine Learning, Artificial Intelligence, and Full-Stack Development
        projects showcasing my technical skills and problem-solving abilities.
      </p>

      <div style={styles.grid}>
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            style={styles.link}
          >
            <div
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(56,189,248,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 0 20px rgba(56,189,248,0.05)";
              }}
            >
              <h3 style={styles.title}>{project.title}</h3>

              <p style={styles.desc}>{project.desc}</p>

              <p style={styles.tech}>{project.tech}</p>

              <p style={styles.linkText}>🚀 View Project →</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    color: "white",
    padding: "100px 20px",
    textAlign: "center",
    maxWidth: "1200px",
    margin: "0 auto",
  },

  heading: {
    fontSize: "42px",
    fontWeight: "700",
    color: "#38bdf8",
    marginBottom: "12px",
  },

  subtext: {
    opacity: 0.8,
    fontSize: "16px",
    lineHeight: "1.7",
    maxWidth: "700px",
    margin: "0 auto 50px",
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
  },

  link: {
    textDecoration: "none",
  },

  card: {
    width: "320px",
    minHeight: "260px",
    padding: "25px",
    borderRadius: "20px",
    background:
      "linear-gradient(145deg, rgba(56,189,248,0.08), rgba(168,85,247,0.05))",
    border: "1px solid rgba(56,189,248,0.2)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 0 20px rgba(56,189,248,0.05)",
    textAlign: "left",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  title: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "12px",
    color: "#fff",
  },

  desc: {
    fontSize: "14px",
    lineHeight: "1.7",
    opacity: 0.8,
    marginBottom: "15px",
  },

  tech: {
    fontSize: "13px",
    color: "#38bdf8",
    fontWeight: "600",
  },

  linkText: {
    marginTop: "15px",
    fontSize: "13px",
    color: "#38bdf8",
    fontWeight: "600",
  },
};