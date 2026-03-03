import { Subject } from "../App";
import { useState } from "react";

type Props = {
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
};

const gradeOptions = [
  "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F"
];

const Grades = ({ subjects, setSubjects }: Props) => {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  const suggestions =
    search.length > 0
      ? subjects.filter((sub) =>
          sub.name.toLowerCase().includes(search.toLowerCase())
        )
      : [];

  const handleSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setSearch(subject.name);
  };

  const assignGrade = (grade: string) => {
    if (!selectedSubject) return;
    const updatedSubjects = subjects.map((sub) =>
      sub.id === selectedSubject.id ? { ...sub, grade } : sub
    );
    setSubjects(updatedSubjects);
    setSelectedSubject(null);
    setSearch("");
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.wrapper}>
        <div style={styles.headerSection}>
          <h1 style={styles.title}>Grade Management</h1>
          <p style={styles.subtitle}>Search for subjects and assign academic grades.</p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Assign Grade</h2>
          
          <div style={styles.searchContainer}>
            <input
              style={styles.input}
              placeholder="Type subject name (e.g. Artificial Intelligence)..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setSelectedSubject(null);
              }}
            />

            {/* Suggestion Dropdown */}
            {suggestions.length > 0 && !selectedSubject && (
              <div style={styles.dropdown}>
                {suggestions.map((sub) => (
                  <div
                    key={sub.id}
                    style={styles.dropdownItem}
                    onClick={() => handleSelect(sub)}
                    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#F8F5F2")}
                    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    {sub.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Grade Selector */}
          {selectedSubject && (
            <div style={styles.selectorArea}>
              <h4 style={styles.selectedLabel}>Assigning to: <span style={{color: '#C5B4A3'}}>{selectedSubject.name}</span></h4>
              <div style={styles.gradeGrid}>
                {gradeOptions.map((grade) => (
                  <button
                    key={grade}
                    style={styles.gradeButton}
                    onClick={() => assignGrade(grade)}
                  >
                    {grade}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Display Existing Grades */}
          <div style={styles.historySection}>
            <h3 style={styles.sectionTitle}>Assigned Grades History</h3>
            <div style={styles.historyList}>
              {subjects.filter((sub) => sub.grade).length > 0 ? (
                subjects
                  .filter((sub) => sub.grade)
                  .map((sub) => (
                    <div key={sub.id} style={styles.historyItem}>
                      <span>{sub.name}</span>
                      <span style={styles.gradeBadge}>{sub.grade}</span>
                    </div>
                  ))
              ) : (
                <p style={{color: '#999', fontSize: '14px'}}>No grades assigned yet.</p>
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
  searchContainer: {
    position: "relative",
    marginBottom: "25px",
  },
  input: {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "10px",
    border: "1.5px solid #F0F0F0",
    backgroundColor: "#FAFAFA",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  },
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    background: "white",
    border: "1px solid #EEE",
    borderRadius: "10px",
    marginTop: "5px",
    zIndex: 10,
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  dropdownItem: {
    padding: "12px 18px",
    cursor: "pointer",
    fontSize: "14px",
    borderBottom: "1px solid #FAFAFA",
    transition: "background 0.2s",
  },
  selectorArea: {
    padding: "20px",
    backgroundColor: "#FDFDFD",
    borderRadius: "12px",
    border: "1px dashed #DDD",
    marginBottom: "30px",
  },
  selectedLabel: {
    margin: "0 0 15px 0",
    fontSize: "15px",
    fontWeight: "600",
  },
  gradeGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  gradeButton: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "1px solid #C5B4A3",
    backgroundColor: "transparent",
    color: "#C5B4A3",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  historySection: {
    marginTop: "40px",
    borderTop: "1px solid #F0F0F0",
    paddingTop: "25px",
  },
  historyList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  historyItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 18px",
    backgroundColor: "#FAFAFA",
    borderRadius: "8px",
    fontSize: "15px",
  },
  gradeBadge: {
    backgroundColor: "#C5B4A3",
    color: "white",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
  },
};

export default Grades;