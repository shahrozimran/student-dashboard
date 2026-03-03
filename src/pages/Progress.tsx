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
  // --- Pie Chart for Grades ---
  const gradeCounts: Record<string, number> = {};
  subjects.forEach((sub) => {
    const grade = sub.grade || "Not Graded";
    gradeCounts[grade] = (gradeCounts[grade] || 0) + 1;
  });

  const pieData = {
    labels: Object.keys(gradeCounts),
    datasets: [
      {
        label: "Number of Subjects",
        data: Object.values(gradeCounts),
        backgroundColor: [
          "#4caf50",
          "#2196f3",
          "#ff9800",
          "#f44336",
          "#9c27b0",
          "#00bcd4",
          "#ffc107",
          "#e91e63",
          "#607d8b",
        ],
      },
    ],
  };

  // --- Bar Chart for Credit Hours ---
  const barData = {
    labels: subjects.map((sub) => sub.name),
    datasets: [
      {
        label: "Credit Hours",
        data: subjects.map((sub) => sub.creditHours),
        backgroundColor: "#C5B4A3", // Updated to match your theme
      },
    ],
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.wrapper}>
        <h2 style={styles.mainTitle}>Progress Overview</h2>

        {/* Charts Container */}
        <div style={styles.chartsGrid}>
          {/* Pie Chart Card */}
          <div style={styles.chartCard}>
            <h3 style={styles.cardTitle}>Grades Distribution</h3>
            <div style={{ flex: 1 }}>
              <Pie data={pieData} options={{ maintainAspectRatio: false }} />
            </div>
          </div>

          {/* Bar Chart Card */}
          <div style={styles.chartCard}>
            <h3 style={styles.cardTitle}>Credit Hours per Subject</h3>
            <div style={{ flex: 1 }}>
              <Bar
                data={barData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                  },
                  scales: {
                    y: {
                      min: 0,
                      max: 4,
                      ticks: { stepSize: 1 },
                      grid: { color: "#f0f0f0" },
                    },
                    x: {
                      grid: { display: false },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Professional Styling ---
const styles: { [key: string]: React.CSSProperties } = {
  pageContainer: {
    width: "100%",
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // This centers the content horizontally
    padding: "40px 20px",
    backgroundColor: "#F8F5F2", // Your theme color
  },
  wrapper: {
    width: "100%",
    maxWidth: "1100px", // Allows room for two charts side-by-side
    display: "flex",
    flexDirection: "column",
    gap: "30px",
  },
  mainTitle: {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "10px",
  },
  chartsGrid: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  chartCard: {
    flex: "1 1 450px", // Cards grow to fill space but won't be smaller than 450px
    maxWidth: "520px",
    height: "450px",
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    padding: "25px",
    border: "1px solid #eee",
  },
  cardTitle: {
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "600",
    color: "#555",
    marginBottom: "20px",
  },
};

export default Progress;