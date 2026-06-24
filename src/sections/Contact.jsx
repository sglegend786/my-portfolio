export default function Contact() {
  return (
    <div style={styles.wrapper} id="contact" className="fade-in">
      <h2 style={styles.heading}>Let’s Work Together 🚀</h2>

      <p style={styles.subtext}>
        I'm open to internships, collaborations, and full-stack / ML opportunities.
        Feel free to connect with me.
      </p>

      <div style={styles.card} className="card-3d">
        <p style={styles.text}>📧 Email: shubhamgoeltps@gmail.com</p>

        <p style={styles.text}>📱 Phone: 8077892854</p>

        <p style={styles.text}>
          🔗 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/shubham-goel-5832a828a/"
            target="_blank"
            rel="noreferrer"
            style={styles.link}
          >
            View Profile
          </a>
        </p>

        {/* CTA BUTTONS */}
        <div style={styles.buttons}>
          <a
            href="mailto:shubhamgoeltps@gmail.com"
            style={styles.primaryBtn}
          >
            Send Email
          </a>

          <a
            href="https://www.linkedin.com/in/shubham-goel-5832a828a/"
            target="_blank"
            rel="noreferrer"
            style={styles.secondaryBtn}
          >
            LinkedIn
          </a>
        </div>

        {/* EXTRA SECTION */}
        <div style={styles.extra}>
          <p>💡 Open for:</p>
          <ul>
            <li>✔ Internships (Frontend / ML)</li>
            <li>✔ Freelance Projects</li>
            <li>✔ Collaboration on AI/ML ideas</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    color: "white",
    padding: "100px 20px",
    textAlign: "center",
    position: "relative",
  },

  heading: {
    fontSize: "38px",
    marginBottom: "10px",
    fontWeight: "700",
    color: "#38bdf8",
  },

  subtext: {
    opacity: 0.75,
    marginBottom: "35px",
    fontSize: "15px",
    maxWidth: "650px",
    marginLeft: "auto",
    marginRight: "auto",
    lineHeight: "1.6",
  },

  card: {
    maxWidth: "520px",
    margin: "0 auto",
    padding: "28px",
    borderRadius: "18px",

    background:
      "linear-gradient(145deg, rgba(56,189,248,0.08), rgba(168,85,247,0.05))",

    border: "1px solid rgba(56,189,248,0.25)",
    backdropFilter: "blur(16px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",

    transition: "all 0.3s ease",
  },

  text: {
    margin: "10px 0",
    fontSize: "14px",
    opacity: 0.9,
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "600",
  },

  buttons: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "20px",
  },

  primaryBtn: {
    padding: "12px 20px",
    background: "#38bdf8",
    color: "black",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  secondaryBtn: {
    padding: "12px 20px",
    border: "1px solid #38bdf8",
    color: "#38bdf8",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "500",
  },

  extra: {
    marginTop: "25px",
    textAlign: "left",
    fontSize: "13px",
    opacity: 0.8,
    lineHeight: "1.6",
  },
};