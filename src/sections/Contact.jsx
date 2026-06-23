export default function Contact() {
  return (
    <div style={styles.wrapper} id="contact">
      <h2 style={styles.heading}>Contact Me</h2>

      <p style={styles.subtext}>
        I'm open to internships, collaborations, and full-stack / ML opportunities.
      </p>

      <div style={styles.card}>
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

        <div style={styles.buttons}>
          <a href="mailto:shubhamgoeltps@gmail.com" style={styles.primaryBtn}>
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
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    color: "white",
    padding: "100px 20px",
    textAlign: "center",
  },

  heading: {
    fontSize: "34px",
    marginBottom: "10px",
    color: "#38bdf8",
  },

  subtext: {
    opacity: 0.7,
    marginBottom: "30px",
    fontSize: "15px",
  },

  card: {
    maxWidth: "500px",
    margin: "0 auto",
    padding: "25px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(12px)",
  },

  text: {
    margin: "10px 0",
    fontSize: "14px",
    opacity: 0.85,
  },

  link: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "bold",
  },

  buttons: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "20px",
  },

  primaryBtn: {
    padding: "10px 18px",
    background: "#38bdf8",
    color: "black",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  secondaryBtn: {
    padding: "10px 18px",
    border: "1px solid #38bdf8",
    color: "#38bdf8",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "500",
  },
};