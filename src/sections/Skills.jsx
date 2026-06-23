export default function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Python", "ML"];

  return (
    <div style={styles.wrapper}>
      <h2>Skills</h2>

      <div style={styles.grid}>
        {skills.map((skill) => (
          <div key={skill} style={styles.chip}>
            {skill}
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
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    justifyContent: "center",
  },

  chip: {
    padding: "10px 16px",
    borderRadius: "999px",

    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",

    fontSize: "14px",
  },
};