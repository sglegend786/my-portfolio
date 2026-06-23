export default function Projects() {
  const projects = [
    {
      title: "Student Performance Predictor",
      desc:
        "ML model that predicts student academic performance based on study hours, attendance, and previous scores.",
      tech: "Python • Scikit-learn • Streamlit",
    },
    {
      title: "Loan Approval Prediction",
      desc:
        "Machine learning system that analyzes applicant data to predict loan approval decisions for financial institutions.",
      tech: "Python • Pandas • Machine Learning",
    },
    {
      title: "Face Recognition System",
      desc:
        "Computer vision project that detects and recognizes faces in real time using OpenCV and deep learning models.",
      tech: "Python • OpenCV • Deep Learning",
    },
  ];

  return (
    <div style={styles.wrapper} id="projects">
      <h2 style={styles.heading}>Projects</h2>

      <p style={styles.subtext}>
        Machine learning and development projects showcasing my problem-solving and full-stack skills.
      </p>

      <div style={styles.grid}>
        {projects.map((project) => (
          <div key={project.title} style={styles.card}>
            <h3 style={styles.title}>{project.title}</h3>

            <p style={styles.desc}>{project.desc}</p>

            <p style={styles.tech}>{project.tech}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    color: "white",
    padding: "90px 20px",
    textAlign: "center",
    maxWidth: "1100px",
    margin: "0 auto",
  },

  heading: {
    fontSize: "36px",
    marginBottom: "10px",
    fontWeight: "bold",
    color: "#38bdf8", // 🔥 FIXED (no black text issue)
    letterSpacing: "-0.5px",
  },

  subtext: {
    opacity: 0.75,
    marginBottom: "45px",
    fontSize: "15px",
    maxWidth: "650px",
    marginLeft: "auto",
    marginRight: "auto",
    lineHeight: "1.5",
  },

  grid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  card: {
    width: "300px",
    padding: "22px",
    borderRadius: "16px",
    textAlign: "left",

    background: "linear-gradient(145deg, rgba(56,189,248,0.08), rgba(168,85,247,0.05))",
    border: "1px solid rgba(56,189,248,0.2)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 0 20px rgba(56,189,248,0.05)",
    transition: "all 0.3s ease",
  },

  title: {
    fontSize: "18px",
    marginBottom: "10px",
    color: "#ffffff",
    fontWeight: "600",
  },

  desc: {
    fontSize: "14px",
    opacity: 0.78,
    lineHeight: "1.5",
    marginBottom: "12px",
  },

  tech: {
    fontSize: "12px",
    fontWeight: "500",
    color: "#38bdf8",
  },
};