import React from "react";
import { Subject } from "../App";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

type Props = {
  subjects: Subject[];
};

const Progress = ({ subjects }: Props) => {
  // --- GPA Logic Mapping ---
  const getGradePoints = (grade: string | undefined): number => {
    const points: Record<string, number> = {
      "A": 4.00, "A-": 3.67,
      "B+": 3.33, "B": 3.00, "B-": 2.67,
      "C+": 2.33, "C": 2.00, "C-": 1.67,
      "D+": 1.33, "D": 1.00, "D-": 0.67,
      "F": 0.00
    };
    return grade ? points[grade] || 0 : 0;
  };

  // --- Calculate SGPA ---
  let totalQualityPoints = 0;
  let totalCreditHours = 0;

  subjects.forEach(sub => {
    if (sub.grade && sub.grade !== "Not Graded") {
      totalQualityPoints += getGradePoints(sub.grade) * sub.creditHours;
      totalCreditHours += sub.creditHours;
    }
  });

  const sgpa = totalCreditHours > 0 ? (totalQualityPoints / totalCreditHours).toFixed(2) : "0.00";

  // --- Chart Data logic remains same ---
  const gradeCounts: Record<string, number> = {};
  subjects.forEach((sub) => {
    const grade = sub.grade || "Not Graded";
    gradeCounts[grade] = (gradeCounts[grade] || 0) + 1;
  });

  const pieData = {
    labels: Object.keys(gradeCounts),
    datasets: [{
      label: "Number of Subjects",
      data: Object.values(gradeCounts),
      backgroundColor: ["#4caf50", "#2196f3", "#ff9800", "#f44336", "#9c27b0", "#00bcd4", "#ffc107", "#e91e63", "#607d8b"],
    }],
  };

  const barData = {
    labels: subjects.map((sub) => sub.name),
    datasets: [{
      label: "Credit Hours",
      data: subjects.map((sub) => sub.creditHours),
      backgroundColor: "#C5B4A3",
    }],
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.wrapper}>
        <h2 style={styles.mainTitle}>Progress Overview</h2>

        <div style={styles.chartsGrid}>
          <div style={styles.chartCard}>
            <h3 style={styles.cardTitle}>Grades Distribution</h3>
            <div style={{ flex: 1 }}><Pie data={pieData} options={{ maintainAspectRatio: false }} /></div>
          </div>

          <div style={styles.chartCard}>
            <h3 style={styles.cardTitle}>Credit Hours per Subject</h3>
            <div style={{ flex: 1 }}>
              <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
            </div>
          </div>
        </div>

        {/* --- Modernized GPA Table --- */}
        <div style={styles.tableCard}>
          <h3 style={styles.cardTitle}>Academic Performance Summary</h3>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeaderRow}>
                <th style={styles.th}>Subject Name</th>
                <th style={styles.th}>Credit Hours</th>
                <th style={styles.th}>Grade</th>
                <th style={styles.th}>Grade Points</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((sub) => (
                <tr key={sub.id} style={styles.tableRow}>
                  <td style={styles.td}>{sub.name}</td>
                  <td style={styles.td}>{sub.creditHours}</td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge, backgroundColor: sub.grade ? "#C5B4A3" : "#EEE" }}>
                      {sub.grade || "N/A"}
                    </span>
                  </td>
                  <td style={styles.td}>{getGradePoints(sub.grade).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={styles.sgpaBanner}>
            <span style={styles.sgpaLabel}>Semester GPA (SGPA)</span>
            <span style={styles.sgpaValue}>{sgpa}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  pageContainer: { width: "100%", minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 20px", backgroundColor: "#F8F5F2" },
  wrapper: { width: "100%", maxWidth: "1100px", display: "flex", flexDirection: "column", gap: "30px" },
  mainTitle: { textAlign: "center", fontSize: "28px", fontWeight: "600", color: "#333", marginBottom: "10px" },
  chartsGrid: { display: "flex", gap: "25px", flexWrap: "wrap", justifyContent: "center" },
  chartCard: { flex: "1 1 450px", maxWidth: "520px", height: "450px", background: "#fff", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column", padding: "25px", border: "1px solid #eee" },
  cardTitle: { textAlign: "center", fontSize: "18px", fontWeight: "600", color: "#555", marginBottom: "20px" },
  
  // --- Table Styles ---
  tableCard: { width: "100%", background: "#fff", borderRadius: "16px", padding: "30px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", border: "1px solid #eee", marginTop: "10px" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "10px" },
  tableHeaderRow: { borderBottom: "2px solid #F8F5F2" },
  th: { textAlign: "left", padding: "15px", color: "#888", fontSize: "14px", fontWeight: "600", textTransform: "uppercase" },
  tableRow: { borderBottom: "1px solid #F0F0F0" },
  td: { padding: "15px", fontSize: "15px", color: "#333" },
  badge: { padding: "4px 12px", borderRadius: "20px", color: "#fff", fontSize: "12px", fontWeight: "bold" },
  
  // --- SGPA Banner ---
  sgpaBanner: { marginTop: "30px", padding: "20px", backgroundColor: "#FDFCFB", borderRadius: "12px", border: "1px solid #C5B4A3", display: "flex", justifyContent: "space-between", alignItems: "center" },
  sgpaLabel: { fontSize: "18px", fontWeight: "600", color: "#555" },
  sgpaValue: { fontSize: "32px", fontWeight: "800", color: "#C5B4A3" }
};

export default Progress;