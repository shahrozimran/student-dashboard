import React, { useState } from "react";
import { Subject } from "../App";

type Props = {
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
};

const Subjects = ({ subjects, setSubjects }: Props) => {
  const [name, setName] = useState("");
  const [creditHours, setCreditHours] = useState("");

  const addSubject = () => {
    if (!name || !creditHours) return;

    const newSubject: Subject = {
      id: Date.now(),
      name,
      creditHours: Number(creditHours),
    };

    setSubjects([...subjects, newSubject]);
    setName("");
    setCreditHours("");
  };

  const deleteSubject = (id: number) => {
    setSubjects(subjects.filter((sub) => sub.id !== id));
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.wrapper}>
        <div style={styles.headerSection}>
          <h1 style={styles.title}>Subject Management</h1>
          <p style={styles.subtitle}>Add and manage your academic courses for this semester.</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Add New Subject</h2>
          
          <div style={styles.formGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Subject Name</label>
              <input
                style={styles.input}
                placeholder="e.g. Data Structures"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Credit Hours</label>
              <input
                style={styles.input}
                type="number"
                placeholder="e.g. 3"
                value={creditHours}
                onChange={(e) => setCreditHours(e.target.value)}
              />
            </div>

            <button 
              onClick={addSubject} 
              style={styles.addButton}
              onMouseOver={(e) => (e.currentTarget.style.opacity = "0.9")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Add Subject
            </button>
          </div>

          <div style={styles.listSection}>
            <h3 style={styles.sectionTitle}>Enrolled Subjects</h3>
            <div style={styles.subjectList}>
              {subjects.length > 0 ? (
                subjects.map((sub) => (
                  <div key={sub.id} style={styles.subjectRow}>
                    <div style={styles.subjectInfo}>
                      <span style={styles.subjectName}>{sub.name}</span>
                      <span style={styles.creditBadge}>{sub.creditHours} Credit Hours</span>
                    </div>
                    <button 
                      onClick={() => deleteSubject(sub.id)}
                      style={styles.deleteButton}
                    >
                      Remove
                    </button>
                  </div>
                ))
              ) : (
                <p style={styles.emptyText}>No subjects added yet. Start by adding one above.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  pageContainer: {
    width: "100%",
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 20px",
    backgroundColor: "#F8F5F2",
  },
  wrapper: {
    width: "100%",
    maxWidth: "800px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  headerSection: {
    textAlign: "left",
  },
  title: {
    fontSize: "26px",
    fontWeight: "600",
    color: "#333",
    margin: "0 0 5px 0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#777",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    padding: "35px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.04)",
    border: "1px solid #EAEAEA",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#444",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr auto",
    gap: "15px",
    alignItems: "flex-end",
    marginBottom: "40px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "12px",
    fontWeight: "700",
    color: "#888",
    textTransform: "uppercase",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "10px",
    border: "1.5px solid #F0F0F0",
    backgroundColor: "#FAFAFA",
    fontSize: "15px",
    outline: "none",
  },
  addButton: {
    backgroundColor: "#C5B4A3",
    color: "white",
    padding: "12px 25px",
    borderRadius: "10px",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    transition: "opacity 0.2s",
    height: "46px",
  },
  listSection: {
    borderTop: "1px solid #F0F0F0",
    paddingTop: "30px",
  },
  subjectList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  subjectRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    backgroundColor: "#FAFAFA",
    borderRadius: "12px",
    border: "1px solid #F0F0F0",
  },
  subjectInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  subjectName: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#333",
  },
  creditBadge: {
    fontSize: "12px",
    color: "#C5B4A3",
    fontWeight: "600",
  },
  deleteButton: {
    backgroundColor: "transparent",
    color: "#ff4d4f",
    border: "1px solid #ff4d4f",
    padding: "6px 15px",
    borderRadius: "6px",
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    fontSize: "14px",
    marginTop: "20px",
  },
};

export default Subjects;