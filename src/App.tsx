import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot"; // Import the Chatbot

import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Grades from "./pages/Grades";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";

export type Subject = {
  id: number;
  name: string;
  creditHours: number;
  grade?: string;
};

export type UserData = {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  dob: string;
  password: string;
  subjects: Subject[];
};

function App() {
  // Logged in user
  const [user, setUser] = useState<string | null>(() => {
    return localStorage.getItem("studentName") || null;
  });

  // Subjects for the logged-in user
  const [subjects, setSubjects] = useState<Subject[]>([]);

  // Load subjects for the logged-in user on initial render
  useEffect(() => {
    if (!user) return;
    const usersStr = localStorage.getItem("users");
    const users: Record<string, UserData> = usersStr ? JSON.parse(usersStr) : {};
    if (users[user]) {
      setSubjects(users[user].subjects || []);
    }
  }, [user]);

  // Save subjects in localStorage whenever updated
  useEffect(() => {
    if (!user) return;
    const usersStr = localStorage.getItem("users");
    const users: Record<string, UserData> = usersStr ? JSON.parse(usersStr) : {};
    users[user] = { ...users[user], subjects };
    localStorage.setItem("users", JSON.stringify(users));
  }, [subjects, user]);

  return (
    <div className="app-container" style={styles.appContainer}>
      {!user ? (
        <Routes>
          <Route path="/login" element={<Login setUser={setUser} setSubjects={setSubjects} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Login setUser={setUser} setSubjects={setSubjects} />} />
        </Routes>
      ) : (
        <div style={styles.layout}>
          <Sidebar />
          <div style={styles.mainWrapper}>
            <Header user={user} setUser={setUser} />
            <main style={styles.contentArea}>
              <Routes>
                <Route path="/" element={<Dashboard user={user} subjects={subjects} />} />
                <Route path="/subjects" element={<Subjects subjects={subjects} setSubjects={setSubjects} />} />
                <Route path="/grades" element={<Grades subjects={subjects} setSubjects={setSubjects} />} />
                <Route path="/progress" element={<Progress subjects={subjects} />} />
                <Route path="/settings" element={<Settings user={user} setUser={setUser} />} />
              </Routes>
            </main>
            <Footer />
            {/* The Chatbot is placed here so it floats over the content */}
            <Chatbot subjects={subjects} />
          </div>
        </div>
      )}
    </div>
  );
}

// Layout Styles to ensure Sidebar and Content align properly
const styles: { [key: string]: React.CSSProperties } = {
  appContainer: {
    minHeight: "100vh",
    backgroundColor: "#F8F5F2",
  },
  layout: {
    display: "flex",
    width: "100%",
  },
  mainWrapper: {
    flex: 1,
    marginLeft: "260px", // Matches your Sidebar width
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },
  contentArea: {
    flex: 1, // Pushes footer to bottom
    width: "100%",
  }
};

export default App;