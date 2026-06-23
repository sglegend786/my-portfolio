export default function Projects() {
  const projects = [
    "Student Performance Predictor",
    "Loan Approval Prediction",
    "Face Recognition System",
  ];

  return (
    <div style={styles.wrapper}>
      <h2>Projects</h2>

      <div style={styles.grid}>
        {projects.map((project) => (
          <div key={project} style={styles.card}>
            <h3>{project}</h3>
            <p>Machine Learning + Web App Project</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    color: "white",
    padding: "80px 20px",
    textAlign: "center",
  },

  grid: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  card: {
    width: "280px",
    padding: "20px",
    borderRadius: "16px",

    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",

    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};