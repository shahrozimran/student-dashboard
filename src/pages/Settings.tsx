import React, { useState, useEffect } from "react";
import { UserData } from "../App";

type Props = {
  user: string;
  setUser: React.Dispatch<React.SetStateAction<string | null>>;
};

const Settings = ({ user, setUser }: Props) => {
  const [data, setData] = useState<UserData | null>(null);
  const [username, setUsername] = useState(user);

  useEffect(() => {
    const usersStr = localStorage.getItem("users");
    const users: Record<string, UserData> = usersStr ? JSON.parse(usersStr) : {};
    if (users[user]) {
      setData(users[user]);
    }
  }, [user]);

  const handleSave = () => {
    if (!data) return;
    const usersStr = localStorage.getItem("users");
    const users: Record<string, UserData> = usersStr ? JSON.parse(usersStr) : {};

    if (username !== user && users[username]) {
      alert("Username already taken!");
      return;
    }

    users[username] = { ...data }; 
    if (username !== user) delete users[user]; 
    
    localStorage.setItem("users", JSON.stringify(users));
    setUser(username);
    alert("Details updated successfully!");
  };

  if (!data) return <div style={styles.loading}>Loading Profile...</div>;

  return (
    <div style={styles.pageContainer}>
      <div style={styles.contentWrapper}>
        <div style={styles.headerSection}>
          <h1 style={styles.title}>Account Settings</h1>
          <p style={styles.subtitle}>Update your personal information and account security.</p>
        </div>

        <div style={styles.card}>
          <div style={styles.grid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>First Name</label>
              <input
                style={styles.input}
                value={data.firstName}
                onChange={(e) => setData({ ...data, firstName: e.target.value })}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Last Name</label>
              <input
                style={styles.input}
                value={data.lastName}
                onChange={(e) => setData({ ...data, lastName: e.target.value })}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Phone Number</label>
              <input
                style={styles.input}
                value={data.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value })}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Date of Birth</label>
              <input
                type="date"
                style={styles.input}
                value={data.dob}
                onChange={(e) => setData({ ...data, dob: e.target.value })}
              />
            </div>

            <div style={{ ...styles.inputGroup, gridColumn: "1 / span 2" }}>
              <label style={styles.label}>Home Address</label>
              <input
                style={styles.input}
                value={data.address}
                onChange={(e) => setData({ ...data, address: e.target.value })}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Username</label>
              <input
                style={styles.input}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                style={styles.input}
                value={data.password}
                onChange={(e) => setData({ ...data, password: e.target.value })}
              />
            </div>
          </div>

          <div style={styles.footerAction}>
            <button onClick={handleSave} style={styles.saveButton}>
              Save All Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // Centers horizontally
    width: "100%",
    minHeight: "80vh", // Keeps content centered without pushing footer off-screen
    padding: "40px 20px",
    backgroundColor: "#F8F5F2",
  },
  contentWrapper: {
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
    fontSize: "24px",
    fontWeight: "600",
    color: "#333",
    margin: "0 0 4px 0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    margin: 0,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    border: "1px solid #eee",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "12px",
    fontWeight: "bold",
    color: "#999",
    textTransform: "uppercase",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "15px",
    outline: "none",
    backgroundColor: "#fafafa",
  },
  footerAction: {
    marginTop: "30px",
    paddingTop: "20px",
    borderTop: "1px solid #eee",
    display: "flex",
    justifyContent: "flex-end",
  },
  saveButton: {
    backgroundColor: "#C5B4A3",
    color: "#fff",
    padding: "10px 24px",
    borderRadius: "6px",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
  },
  loading: {
    padding: "100px",
    textAlign: "center",
    color: "#888",
  }
};

export default Settings;