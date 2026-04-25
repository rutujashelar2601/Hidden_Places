import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
   // 🔓 LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("user"); // clear user session
    window.location.href = "/login"; // redirect to login
  };
  return (
    <div style={styles.sidebar}>

      <h2 style={styles.logo}>Admin</h2>

     <NavLink to="/dashboard" style={styles.link}>📊 Dashboard</NavLink>
      <NavLink to="/add" style={styles.link}>➕ Add Place</NavLink>
      <NavLink to="/manage" style={styles.link}>📍 Manage Places</NavLink>
      <NavLink to="/search" style={styles.link}>🔍 Search Places</NavLink>
      <NavLink to="adminreview" style={styles.link}>⭐ Reviews</NavLink>
      <NavLink to="/dashboard" style={styles.link}>📊 Analytics</NavLink>
      <button onClick={handleLogout} style={styles.logoutBtn}>
          🚪 Logout
        </button>

    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    backgroundColor: "#2c3e50",
    color: "white",
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    position: "fixed"
  },
  logo: {
    marginBottom: "30px"
  },
 link: {
  color: "white",
  textDecoration: "none",
  margin: "10px 0",
  padding: "10px",
  borderRadius: "5px",
  transition: "0.3s"
},

  logoutBtn: {
    padding: "8px 15px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
}