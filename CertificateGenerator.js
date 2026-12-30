import { useState } from "react";
import jsPDF from "jspdf";

function CertificateGenerator() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("AI & Machine Learning");

  const generateCertificate = () => {
    const doc = new jsPDF();

    // Border
    doc.setDrawColor(0);
    doc.rect(10, 10, 190, 277);

    // Title
    doc.setFontSize(24);
    doc.text("Certificate of Completion", 35, 40);

    // Name
    doc.setFontSize(20);
    doc.text(`This is to certify that`, 40, 70);

    doc.setFontSize(26);
    doc.text(name || "Student Name", 55, 95);

    // Course
    doc.setFontSize(18);
    doc.text(`has successfully completed`, 45, 125);

    doc.setFontSize(20);
    doc.text(course, 55, 145);

    // Footer
    doc.setFontSize(14);
    doc.text("AIverse Learning Platform", 60, 200);

    doc.save("AIverse_Certificate.pdf");
  };

  return (
    <div className="card" style={styles.container}>
      <h2>🎓 Certificate Generator</h2>

      <p style={{ color: "gray" }}>
        Generate your AI learning completion certificate
      </p>

      <div style={styles.form}>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={styles.input}
        >
          <option>AI & Machine Learning</option>
          <option>Deep Learning</option>
          <option>Data Science</option>
          <option>Neural Networks</option>
        </select>

        <button onClick={generateCertificate} style={styles.button}>
          🎓 Generate Certificate
        </button>
      </div>

      <div style={styles.preview}>
        <h3>📄 Preview</h3>
        <p><b>Name:</b> {name || "Your Name"}</p>
        <p><b>Course:</b> {course}</p>
      </div>
    </div>
  );
}

export default CertificateGenerator;

const styles = {
  container: {
    textAlign: "center"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "15px"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },

  button: {
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px"
  },

  preview: {
    marginTop: "15px",
    padding: "10px",
    background: "#f3f4f6",
    borderRadius: "10px",
    textAlign: "left"
  }
};