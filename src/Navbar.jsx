import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <div style={styles.navbar}>

      <h2 style={styles.logo}>Admin Panel</h2>

      <div>
        <NavLink to="/" style={styles.link}>Dashboard</NavLink>
        <NavLink to="/add" style={styles.link}>Add Place</NavLink>
      </div>

    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#2c3e50",
    padding: "15px 30px",
    color: "white"
  },
  logo: {
    margin: 0
  },
  link: {
    margin: "0 10px",
    textDecoration: "none",
    color: "white",
    fontWeight: "bold"
  }
};