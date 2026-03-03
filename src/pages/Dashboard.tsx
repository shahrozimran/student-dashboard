import React, { useEffect, useState } from "react";
import { Subject, UserData } from "../App";

type Props = {
  user: string;
  subjects?: Subject[];
};

const Dashboard = ({ user, subjects = [] }: Props) => {
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const usersStr = localStorage.getItem("users");
    const users: Record<string, UserData> = usersStr ? JSON.parse(usersStr) : {};
    if (users[user]) {
      setUserData(users[user]);
    }
  }, [user]);

  return (
    <div style={styles.pageContainer}>
      <div style={styles.wrapper}>
        
        {/* Welcome Section */}
        <div style={styles.welcomeCard}>
          <div style={styles.welcomeText}>
            <h1 style={styles.title}>Welcome Back, {userData?.firstName || user} 👋</h1>
            <p style={styles.subtitle}>Here is a quick overview of your academic progress and profile.</p>
          </div>
        </div>

        <div style={styles.dashboardGrid}>
          {/* Subjects Table Card */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Enrolled Subjects</h3>
            {subjects.length === 0 ? (
              <p style={styles.emptyText}>No subjects added yet. Visit the Subjects page to get started.</p>
            ) : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Subject</th>
                      <th style={styles.thCenter}>Credits</th>
                      <th style={styles.thCenter}>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjects.map((sub) => (
                      <tr key={sub.id} style={styles.tr}>
                        <td style={styles.td}>{sub.name}</td>
                        <td style={styles.tdCenter}>{sub.creditHours}</td>
                        <td style={styles.tdCenter}>
                          <span style={sub.grade ? styles.gradeBadge : styles.noGrade}>
                            {sub.grade || "N/A"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Personal Details Card */}
          {userData && (
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Profile Summary</h3>
              <div style={styles.detailsGrid}>
                <div style={styles.detailItem}>
                  <label style={styles.label}>Full Name</label>
                  <p style={styles.value}>{userData.firstName} {userData.lastName}</p>
                </div>
                <div style={styles.detailItem}>
                  <label style={styles.label}>Username</label>
                  <p style={styles.value}>@{user}</p>
                </div>
                <div style={styles.detailItem}>
                  <label style={styles.label}>Contact</label>
                  <p style={styles.value}>{userData.phone}</p>
                </div>
                <div style={styles.detailItem}>
                  <label style={styles.label}>Date of Birth</label>
                  <p style={styles.value}>{userData.dob}</p>
                </div>
                <div style={{ ...styles.detailItem, gridColumn: "1 / span 2" }}>
                  <label style={styles.label}>Mailing Address</label>
                  <p style={styles.value}>{userData.address}</p>
                </div>
              </div>
            </div>
          )}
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
    maxWidth: "1000px",
    display: "flex",
    flexDirection: "column",
    gap: "25px",
  },
  welcomeCard: {
    backgroundColor: "#C5B4A3", // Your theme accent color
    borderRadius: "16px",
    padding: "35px",
    color: "white",
    boxShadow: "0 10px 20px rgba(197, 180, 163, 0.2)",
    marginBottom: "10px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    margin: "0 0 8px 0",
  },
  subtitle: {
    fontSize: "15px",
    opacity: 0.9,
    margin: 0,
  },
  dashboardGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    padding: "30px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
    border: "1px solid #EEE",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "20px",
    borderLeft: "4px solid #C5B4A3",
    paddingLeft: "12px",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    fontSize: "13px",
    textTransform: "uppercase",
    color: "#888",
    borderBottom: "2px solid #F5F5F5",
  },
  thCenter: {
    textAlign: "center",
    padding: "12px",
    fontSize: "13px",
    textTransform: "uppercase",
    color: "#888",
    borderBottom: "2px solid #F5F5F5",
  },
  tr: {
    borderBottom: "1px solid #FAFAFA",
  },
  td: {
    padding: "15px 12px",
    fontSize: "15px",
    color: "#444",
  },
  tdCenter: {
    textAlign: "center",
    padding: "15px 12px",
    fontSize: "15px",
    color: "#444",
  },
  gradeBadge: {
    backgroundColor: "#F0EAE4",
    color: "#C5B4A3",
    padding: "4px 12px",
    borderRadius: "6px",
    fontWeight: "700",
    fontSize: "13px",
  },
  noGrade: {
    color: "#CCC",
    fontSize: "13px",
  },
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  detailItem: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  label: {
    fontSize: "11px",
    fontWeight: "700",
    color: "#AAA",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  value: {
    fontSize: "15px",
    color: "#333",
    margin: 0,
    fontWeight: "500",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    padding: "20px",
    fontStyle: "italic",
  },
};

export default Dashboard;