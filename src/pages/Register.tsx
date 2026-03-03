import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Subject } from "../App";

type Props = {};

type UserData = {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  dob: string;
  password: string;
  subjects: Subject[];
};

const Register = ({}: Props) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [dob, setDob] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {
    if (!firstName || !lastName || !phone || !address || !dob || !username || !password) {
      alert("Please fill all fields!");
      return;
    }

    const usersStr = localStorage.getItem("users");
    const users: Record<string, UserData> = usersStr ? JSON.parse(usersStr) : {};

    if (users[username]) {
      alert("Username already exists!");
      return;
    }

    users[username] = {
      firstName,
      lastName,
      phone,
      address,
      dob,
      password,
      subjects: [],
    };

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful! You can now login.");
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f1ea",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          minWidth: "350px",
          display: "flex",
          flexDirection: "column",
          gap: "12px", // spacing between rows
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>Register</h2>

        <input
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <input
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <input
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <input
          type="date"
          placeholder="Date of Birth"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "8px", width: "100%" }}
        />

        <button
          onClick={handleRegister}
          style={{ width: "100%", padding: "10px", marginTop: "10px" }}
        >
          Register
        </button>

        <p style={{ marginTop: "10px", textAlign: "center" }}>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;