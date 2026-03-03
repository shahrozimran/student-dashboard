import React from "react";
import logo from "./logo.png";

type Props = {
  user?: string;
  setUser?: React.Dispatch<React.SetStateAction<string | null>>;
};

const Header = ({ user, setUser }: Props) => {
  const handleLogout = () => {
    localStorage.removeItem("studentName");
    setUser && setUser(null);
  };

  return (
    <header style={styles.header}>
      <div style={styles.brandContainer}>
        {/* Replaced the 🎓 emoji with your custom logo img */}
        <img src={logo} alt="Student Dashboard Logo" style={styles.logoImage} />
        
        <h2 style={styles.logoText}>
          Student Dashboard
          {user && <span style={styles.divider}> | </span>}
          {user && <span style={styles.welcomeText}>Welcome, {user}</span>}
        </h2>
      </div>

      {user && (
        <button 
          onClick={handleLogout} 
          style={styles.logoutButton}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#FDFCFB")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#FFFFFF")}
        >
          Logout
        </button>
      )}
    </header>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#FFFFFF",
    padding: "15px 40px",
    borderBottom: "1px solid #EAEAEA",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
  },
  brandContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  // New style for your logo image
  logoImage: {
    height: "45px", // Adjust height to keep the header sleek
    width: "auto",
    borderRadius: "8px", // Optional: matches your button rounding
  },
  logoText: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#2D2D2D",
    margin: 0,
    letterSpacing: "-0.5px",
    display: "flex",
    alignItems: "center",
  },
  divider: {
    color: "#DDD",
    margin: "0 10px",
    fontWeight: "300",
  },
  welcomeText: {
    color: "#C5B4A3", 
    fontWeight: "500",
  },
  logoutButton: {
    backgroundColor: "#FFFFFF",
    color: "#888",
    border: "1px solid #EEE",
    padding: "8px 20px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
  },
};

export default Header;