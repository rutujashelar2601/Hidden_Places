import React, { useState } from "react";
import axios from "axios";

export default function UserRegister() {

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    address: "",
    dob: "",
    email: "",
    mobileNo: "",
    username: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const BASE_URL = "http://localhost:8080/users";

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Password match validation
    if (user.password !== user.confirmPassword) {
      setError("Passwords do not match ❌");
      setMessage("");
      return;
    }

    axios.post(BASE_URL, user)
      .then(() => {
        setMessage("Registered Successfully 🎉");
        setError("");

        setUser({
          firstName: "", lastName: "", address: "", dob: "",
          email: "", mobileNo: "", username: "",
          password: "", confirmPassword: ""
        });
      })
      .catch(() => {
        setError("Registration failed ❌");
        setMessage("");
      });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.title}>Create Account 👤</h2>
        <p style={styles.subtitle}>Register to get started</p>

        <form onSubmit={handleSubmit} style={styles.form}>

          <div style={styles.row}>
            <input name="firstName" placeholder="First Name" value={user.firstName} onChange={handleChange} style={styles.input} required />
            <input name="lastName" placeholder="Last Name" value={user.lastName} onChange={handleChange} style={styles.input} required />
          </div>

          <input name="address" placeholder="Address" value={user.address} onChange={handleChange} style={styles.input} required />

          <input type="date" name="dob" value={user.dob} onChange={handleChange} style={styles.input} required />

          <input type="email" name="email" placeholder="Email" value={user.email} onChange={handleChange} style={styles.input} required />

          <input name="mobileNo" placeholder="Mobile No" value={user.mobileNo} onChange={handleChange} style={styles.input} required />

          <input name="username" placeholder="Username" value={user.username} onChange={handleChange} style={styles.input} required />

          <input type="password" name="password" placeholder="Password" value={user.password} onChange={handleChange} style={styles.input} required />

          <input type="password" name="confirmPassword" placeholder="Confirm Password" value={user.confirmPassword} onChange={handleChange} style={styles.input} required />

          {error && <p style={styles.error}>{error}</p>}
          {message && <p style={styles.success}>{message}</p>}

          <button type="submit" style={styles.button}>
            Register
          </button>

        </form>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)"
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "400px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center"
  },
  title: {
    marginBottom: "5px",
    color: "#333"
  },
  subtitle: {
    marginBottom: "20px",
    color: "#777",
    fontSize: "14px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  row: {
    display: "flex",
    gap: "10px"
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px"
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#667eea",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer"
  },
  error: {
    color: "red",
    fontSize: "13px"
  },
  success: {
    color: "green",
    fontSize: "13px"
  }
};