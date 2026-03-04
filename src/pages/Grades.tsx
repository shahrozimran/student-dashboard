import { Subject } from "../App";
import { useState, useEffect } from "react";

type Assessment = {
  id: string;
  name: string;
  weight: number; 
  score: number;  
};

type Props = {
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
};

const Grades = ({ subjects, setSubjects }: Props) => {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [predictionResult, setPredictionResult] = useState<string | null>(null);
  const [assessments, setAssessments] = useState<Assessment[]>([
    { id: Date.now().toString(), name: "", weight: 0, score: 0 },
  ]);

  // FIX: Identify the last calculated subject by checking which one was updated last
  // We can find the first subject that has a 'grade' assigned
  const lastCalculated = subjects.filter(s => s.grade).reverse()[0];

  const suggestions = search.length > 0
    ? subjects.filter((sub) => sub.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  useEffect(() => {
    if (selectedSubject) {
      // @ts-ignore
      if (selectedSubject.savedAssessments) {
        // @ts-ignore
        setAssessments(selectedSubject.savedAssessments);
        setPredictionResult(selectedSubject.grade || null);
      } else {
        setAssessments([{ id: Date.now().toString(), name: "", weight: 0, score: 0 }]);
        setPredictionResult(null);
      }
    }
  }, [selectedSubject]);

  const handleSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setSearch(subject.name);
  };

  const addRow = () => setAssessments([...assessments, { id: Date.now().toString(), name: "", weight: 0, score: 0 }]);
  const removeRow = (id: string) => assessments.length > 1 && setAssessments(assessments.filter(a => a.id !== id));

  const updateAsm = (id: string, field: keyof Assessment, val: string) => {
    setAssessments(assessments.map(a => a.id === id ? { ...a, [field]: field === 'name' ? val : Number(val) } : a));
  };

  const predictGrade = () => {
    const totalWeight = assessments.reduce((acc, curr) => acc + curr.weight, 0);
    if (totalWeight !== 100) return alert(`Total weightage must be 100%. Current: ${totalWeight}%`);

    const score = assessments.reduce((acc, curr) => acc + (curr.score * (curr.weight / 100)), 0);
    
    let grade = "F";
    if (score >= 90) grade = "A";
    else if (score >= 85) grade = "A-";
    else if (score >= 80) grade = "B+";
    else if (score >= 75) grade = "B";
    else if (score >= 70) grade = "B-";
    else if (score >= 65) grade = "C+";
    else if (score >= 60) grade = "C";
    else if (score >= 55) grade = "C-";
    else if (score >= 50) grade = "D+";
    else if (score >= 45) grade = "D";
    else if (score >= 40) grade = "D-";

    setPredictionResult(grade);

    setSubjects(subjects.map(s => 
      s.id === selectedSubject?.id 
        ? { ...s, grade, savedAssessments: assessments, lastUpdated: Date.now() } 
        : s
    ));
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.mainLayout}>
        <div style={styles.contentCard}>
          <h2 style={styles.cardTitle}>Custom Grade Predictor</h2>
          <p style={styles.cardSubtitle}>Search for a subject to edit or calculate grades.</p>

          <div style={styles.searchWrapper}>
            <input
              style={styles.searchInput}
              placeholder="Search Subject..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setSelectedSubject(null); }}
            />
            {suggestions.length > 0 && !selectedSubject && (
              <div style={styles.dropdown}>
                {suggestions.map((s) => (
                  <div key={s.id} onClick={() => handleSelect(s)} style={styles.dropItem}>{s.name}</div>
                ))}
              </div>
            )}
          </div>

          {selectedSubject && (
            <div style={styles.calculatorSection}>
              <div style={styles.subjectHeader}>
                <span style={styles.subjectLabel}>Editing: </span>
                <span style={styles.subjectName}>{selectedSubject.name}</span>
              </div>

              {assessments.map(asm => (
                <div key={asm.id} style={styles.inputRow}>
                  <input style={styles.textInput} placeholder="Type" value={asm.name} onChange={e => updateAsm(asm.id, 'name', e.target.value)} />
                  <input style={styles.numberInput} type="number" placeholder="Weight %" value={asm.weight || ""} onChange={e => updateAsm(asm.id, 'weight', e.target.value)} />
                  <input style={styles.numberInput} type="number" placeholder="Marks" value={asm.score || ""} onChange={e => updateAsm(asm.id, 'score', e.target.value)} />
                  <button onClick={() => removeRow(asm.id)} style={styles.deleteButton}>×</button>
                </div>
              ))}

              <button onClick={addRow} style={styles.addButton}>+ Add Component</button>

              {predictionResult && (
                <div style={styles.resultBox}>
                  <p style={styles.resultLabel}>Predicted Grade</p>
                  <h1 style={styles.resultGrade}>{predictionResult}</h1>
                </div>
              )}
              
              <div style={styles.footerRow}>
                <div style={styles.weightTracker}>
                  Total: <span style={{ color: assessments.reduce((a,c) => a+c.weight, 0) === 100 ? '#28a745' : '#dc3545' }}>
                    {assessments.reduce((acc, curr) => acc + curr.weight, 0)}%
                  </span>
                </div>
                <button onClick={predictGrade} style={styles.predictButton}>Update & Save</button>
              </div>
            </div>
          )}
        </div>

        {/* PERSISTENT SIDEBAR */}
        <div style={styles.historySidebar}>
          <h3 style={styles.sidebarTitle}>Recent Calculation</h3>
          {lastCalculated ? (
            <div style={styles.historyCard}>
              <p style={styles.historySubject}>{lastCalculated.name}</p>
              <div style={styles.historyGradeBadge}>{lastCalculated.grade}</div>
              <button 
                onClick={() => handleSelect(lastCalculated)} 
                style={styles.editBtn}
              >
                Edit Again
              </button>
            </div>
          ) : (
            <p style={styles.noHistory}>No recent calculations</p>
          )}
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  pageContainer: { display: "flex", justifyContent: "center", padding: "60px 20px", backgroundColor: "#f9f9f9", minHeight: "80vh" },
  mainLayout: { display: "flex", gap: "30px", width: "100%", maxWidth: "1000px", alignItems: "flex-start" },
  contentCard: { flex: 2, backgroundColor: "#ffffff", borderRadius: "16px", padding: "40px", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)", textAlign: "center" },
  historySidebar: { flex: 1, backgroundColor: "#ffffff", borderRadius: "16px", padding: "25px", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)", border: "1px solid #f0f0f0", position: "sticky", top: "20px" },
  sidebarTitle: { fontSize: "16px", fontWeight: "700", color: "#333", marginBottom: "15px", textAlign: "left" },
  historyCard: { backgroundColor: "#fdf8f4", padding: "20px", borderRadius: "12px", border: "1px solid #C5B4A3", textAlign: "center" },
  historySubject: { fontSize: "14px", fontWeight: "600", color: "#555", marginBottom: "10px" },
  historyGradeBadge: { display: "inline-block", backgroundColor: "#C5B4A3", color: "white", padding: "10px 20px", borderRadius: "10px", fontSize: "24px", fontWeight: "800" },
  editBtn: { marginTop: "15px", width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #C5B4A3", background: "none", color: "#C5B4A3", cursor: "pointer", fontSize: "12px", fontWeight: "600" },
  noHistory: { fontSize: "13px", color: "#999", textAlign: "left" },
  cardTitle: { fontSize: "24px", fontWeight: "700", color: "#333", marginBottom: "8px" },
  cardSubtitle: { fontSize: "14px", color: "#888", marginBottom: "32px" },
  searchWrapper: { position: "relative", marginBottom: "20px" },
  searchInput: { width: "100%", padding: "14px 20px", borderRadius: "10px", border: "1px solid #eee", backgroundColor: "#fafafa", outline: "none" },
  dropdown: { position: "absolute", top: "100%", left: 0, right: 0, background: "white", borderRadius: "10px", border: "1px solid #eee", zIndex: 10, marginTop: "5px" },
  dropItem: { padding: "12px 20px", cursor: "pointer", textAlign: "left", fontSize: "14px" },
  calculatorSection: { marginTop: "30px", textAlign: "left", borderTop: "1px solid #f5f5f5", paddingTop: "30px" },
  subjectHeader: { marginBottom: "20px" },
  subjectLabel: { color: "#888" },
  subjectName: { fontWeight: "700", color: "#C5B4A3" },
  inputRow: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 40px", gap: "12px", marginBottom: "10px" },
  textInput: { padding: "12px", borderRadius: "8px", border: "1px solid #eee" },
  numberInput: { padding: "12px", borderRadius: "8px", border: "1px solid #eee", textAlign: "center" },
  deleteButton: { background: "none", border: "none", color: "#ff4d4f", fontSize: "22px", cursor: "pointer" },
  addButton: { width: "100%", padding: "12px", marginTop: "10px", borderRadius: "8px", border: "1px dashed #C5B4A3", color: "#C5B4A3", background: "none", cursor: "pointer" },
  resultBox: { marginTop: "30px", padding: "20px", backgroundColor: "#fdf8f4", borderRadius: "16px", border: "2px solid #C5B4A3", textAlign: "center" },
  resultLabel: { fontSize: "12px", color: "#888", textTransform: "uppercase" },
  resultGrade: { fontSize: "56px", fontWeight: "900", color: "#C5B4A3", margin: "0" },
  footerRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "30px" },
  weightTracker: { fontSize: "14px", fontWeight: "600" },
  predictButton: { padding: "12px 30px", borderRadius: "8px", backgroundColor: "#C5B4A3", color: "white", border: "none", fontWeight: "700", cursor: "pointer" }
};

export default Grades;