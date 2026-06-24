export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Programming",
      skills: ["Python", "C", "C++", "Java"],
    },
    {
      title: "Machine Learning",
      skills: ["Scikit-learn", "Pandas", "NumPy", "ML Models"],
    },
    {
      title: "Tools & Others",
      skills: ["Git", "GitHub", "Streamlit", "VS Code"],
    },
  ];

  return (
    <div style={styles.wrapper} id="skills" className="fade-in">
      <h2 style={styles.heading}>Skills</h2>

      <p style={styles.subtext}>
        Technologies and tools I use to build scalable web apps and machine learning solutions.
      </p>

      <div style={styles.container}>
        {skillCategories.map((cat) => (
          <div
            key={cat.title}
            style={styles.card}
            className="card-3d"
          >
            <h3 style={styles.title}>{cat.title}</h3>

            <div style={styles.grid}>
              {cat.skills.map((skill) => (
                <span key={skill} style={styles.chip}>
                  {skill}
                </span>
              ))}
            </div>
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
    maxWidth: "1000px",
    margin: "0 auto",
    position: "relative",
  },

  heading: {
    fontSize: "38px",
    marginBottom: "10px",
    fontWeight: "700",
    color: "#38bdf8",
    letterSpacing: "-0.5px",
  },

  subtext: {
    opacity: 0.75,
    marginBottom: "45px",
    fontSize: "15px",
    maxWidth: "600px",
    marginLeft: "auto",
    marginRight: "auto",
    lineHeight: "1.6",
  },

  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "22px",
    justifyContent: "center",
  },

  card: {
    width: "250px",
    padding: "22px",
    borderRadius: "18px",
    textAlign: "left",

    background:
      "linear-gradient(145deg, rgba(56,189,248,0.08), rgba(168,85,247,0.05))",

    border: "1px solid rgba(56,189,248,0.25)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",

    transition: "all 0.3s ease",
  },

  title: {
    fontSize: "16px",
    marginBottom: "12px",
    color: "#38bdf8",
    fontWeight: "600",
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },

  chip: {
    padding: "6px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "500",

    background: "rgba(56, 189, 248, 0.12)",
    border: "1px solid rgba(56, 189, 248, 0.3)",
    color: "#38bdf8",
  },
};