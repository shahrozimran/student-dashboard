import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Subject } from "../App";

type Props = {
  setUser: React.Dispatch<React.SetStateAction<string | null>>;
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
};

const MAX_ATTEMPTS = 5;
const INITIAL_WAIT = 60;

type UserData = {
  password: string;
  subjects: Subject[];
};

const Login = ({ setUser, setSubjects }: Props) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [attempts, setAttempts] = useState<number>(() => Number(localStorage.getItem("loginAttempts") || 0));
  const [lockUntil, setLockUntil] = useState<number>(() => Number(localStorage.getItem("lockUntil") || 0));
  const [waitTime, setWaitTime] = useState<number>(() => Number(localStorage.getItem("waitTime") || INITIAL_WAIT));
  const [timeLeft, setTimeLeft] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    if (lockUntil > Date.now()) {
      const interval = setInterval(() => {
        const left = Math.ceil((lockUntil - Date.now()) / 1000);
        setTimeLeft(left > 0 ? left : 0);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [lockUntil]);

  const handleLogin = () => {
    if (Date.now() < lockUntil) return;

    const usersStr = localStorage.getItem("users");
    const users: Record<string, UserData & { subjects: Subject[] }> = usersStr ? JSON.parse(usersStr) : {};

    if (users[username] && users[username].password === password) {
      setUser(username);
      setSubjects(users[username].subjects || []);
      localStorage.setItem("studentName", username);
      localStorage.removeItem("loginAttempts");
      localStorage.removeItem("lockUntil");
      localStorage.removeItem("waitTime");
      navigate("/");
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      localStorage.setItem("loginAttempts", String(newAttempts));

      if (newAttempts >= MAX_ATTEMPTS) {
        const newLockUntil = Date.now() + waitTime * 1000;
        setLockUntil(newLockUntil);
        localStorage.setItem("lockUntil", String(newLockUntil));
        const nextWait = waitTime * 2;
        setWaitTime(nextWait);
        localStorage.setItem("waitTime", String(nextWait));
        setAttempts(0);
        localStorage.setItem("loginAttempts", "0");
      }

      alert("Incorrect username or password!");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", justifyContent: "center", alignItems: "center", background: "#f5f1ea" }}>
      <div style={{ background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", minWidth: "300px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: "15px", padding: "8px" }}
        />

        {lockUntil > Date.now() && (
          <p style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>
            Too many attempts. Wait {timeLeft} seconds.
          </p>
        )}

        <button
          onClick={handleLogin}
          style={{ width: "100%", marginBottom: "10px" }}
          disabled={lockUntil > Date.now()}
        >
          Login
        </button>

        <p style={{ marginTop: "10px", textAlign: "center" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "blue", textDecoration: "underline" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;