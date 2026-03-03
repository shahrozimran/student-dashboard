import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={styles.sidebar}>
      <div style={styles.navGroup}>
        <NavLink 
          to="/" 
          style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
        >
          <span style={styles.icon}>📊</span> Dashboard
        </NavLink>

        <NavLink 
          to="/subjects" 
          style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
        >
          <span style={styles.icon}>📚</span> Subjects
        </NavLink>

        <NavLink 
          to="/grades" 
          style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
        >
          <span style={styles.icon}>📝</span> Grades
        </NavLink>

        <NavLink 
          to="/progress" 
          style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
        >
          <span style={styles.icon}>📈</span> Progress
        </NavLink>

        <NavLink 
          to="/settings" 
          style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
        >
          <span style={styles.icon}>⚙️</span> Settings
        </NavLink>
      </div>
      
      <div style={styles.footerInfo}>
        <p style={styles.footerText}>© 2026 Student Portal</p>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  sidebar: {
    width: "260px",
    height: "100vh",
    backgroundColor: "#FFFFFF",
    borderRight: "1px solid #EAEAEA",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "30px 15px",
    position: "fixed",
    left: 0,
    top: 0,
    zIndex: 900,
  },
  navGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "80px", // Pushes links down to align with Header height
  },
  link: {
    display: "flex",
    alignItems: "center",
    padding: "12px 20px",
    textDecoration: "none",
    color: "#666",
    fontSize: "15px",
    fontWeight: "500",
    borderRadius: "10px",
    transition: "all 0.2s ease",
  },
  activeLink: {
    display: "flex",
    alignItems: "center",
    padding: "12px 20px",
    textDecoration: "none",
    color: "#4B3F2F",
    backgroundColor: "#F8F5F2", // Matching your page background theme
    fontSize: "15px",
    fontWeight: "600",
    borderRadius: "10px",
    borderLeft: "4px solid #C5B4A3", // Accent color from your buttons
  },
  icon: {
    marginRight: "12px",
    fontSize: "18px",
  },
  footerInfo: {
    padding: "20px",
    borderTop: "1px solid #FAFAFA",
  },
  footerText: {
    fontSize: "12px",
    color: "#AAA",
    margin: 0,
    textAlign: "center",
  },
};

export default Sidebar;