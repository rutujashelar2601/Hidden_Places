import React from 'react';
import { Link } from 'react-router-dom';

export default function UserDashboard() {

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div style={styles.sidebar}>

      <h2 style={styles.logo}>User Dashboard</h2>

      <ul style={styles.menu}>

        <li>
          <Link to="/user/dashboard" style={styles.link}>🏠 Dashboard</Link>
        </li>
        <li>
          <Link to="/user/addplace" style={styles.link}>➕ Add Places</Link>
        </li>

        <li>
          <Link to="/user/search" style={styles.link}>🔍 Search Places</Link>
        </li>

        <li>
          <Link to="/user/review" style={styles.link}>⭐ Give Review</Link>
        </li>

        <li>
          <Link to="/user/myreviews" style={styles.link}>📝 My Reviews</Link>
        </li>

      </ul>

      {/*  LOGOUT */}
      <button onClick={handleLogout} style={styles.logoutBtn}>
        🚪 Logout
      </button>

    </div>
  );
}

//  STYLES
const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    backgroundColor: "#2c3e50",
    color: "white",
    padding: "20px",
    position: "fixed"
  },
  logo: {
    marginBottom: "30px",
    textAlign: "center"
  },
  menu: {
    listStyle: "none",
    padding: 0
  },
  link: {
    display: "block",
    padding: "10px",
    color: "white",
    textDecoration: "none",
    marginBottom: "10px",
    borderRadius: "6px"
  },
  logoutBtn: {
    marginTop: "30px",
    width: "100%",
    padding: "10px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};