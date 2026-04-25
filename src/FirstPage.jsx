import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function FirstPage() {

  const navigate = useNavigate();

  return (
    <div style={styles.page}>

      {/* NAVBAR */}
      <div style={styles.navbar}>
        <h2 style={styles.logo}>🌍 Hidden Places Explorer</h2>

        <div style={styles.navButtons}>
          <button onClick={() => navigate("/login")} style={styles.loginBtn}>
            Login
          </button>

          <button onClick={() => navigate("/register")} style={styles.registerBtn}>
            Register
          </button>
        </div>
      </div>

      {/* HERO SECTION */}
      <div style={styles.hero}>

        <h1 style={styles.title}>
          Discover Amazing Places Around You 🌍
        </h1>

        <p style={styles.subtitle}>
          Explore, review, and share the best places added by users & community.
        </p>

        <div style={styles.heroButtons}>
          <button onClick={() => navigate("/login")} style={styles.primaryBtn}>
            Get Started
          </button>

          <button onClick={() => navigate("/search")} style={styles.secondaryBtn}>
            Explore Places
          </button>
        </div>

      </div>

      {/* FEATURES */}
      <div style={styles.features}>

        <div style={styles.card}>
          <h3>📍 Explore Places</h3>
          <p>Find amazing locations added by users.</p>
        </div>

        <div style={styles.card}>
          <h3>⭐ Write Reviews</h3>
          <p>Share your experience with others.</p>
        </div>

        <div style={styles.card}>
          <h3>📸 View Details</h3>
          <p>See full information of each place.</p>
        </div>

      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <p>© 2026 Travel Explorer | Built with React 🚀</p>
      </div>

    </div>
  );
}

// 🎨 STYLES (RESPONSIVE + MODERN)
const styles = {

  page: {
    fontFamily: "Arial",
    background: "linear-gradient(135deg, #e0f7fa, #f4f6f9)",
    minHeight: "100vh"
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#2c3e50",
    color: "#fff",
    flexWrap: "wrap"
  },

  logo: {
    fontSize: "20px"
  },

  navButtons: {
    display: "flex",
    gap: "10px"
  },

  loginBtn: {
    padding: "8px 15px",
    border: "1px solid #fff",
    background: "transparent",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer"
  },

  registerBtn: {
    padding: "8px 15px",
    background: "#f39c12",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  hero: {
    textAlign: "center",
    padding: "80px 20px"
  },

  title: {
    fontSize: "36px",
    marginBottom: "10px"
  },

  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "25px"
  },

  heroButtons: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap"
  },

  primaryBtn: {
    padding: "12px 20px",
    background: "#2c3e50",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  secondaryBtn: {
    padding: "12px 20px",
    background: "#f39c12",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "40px 20px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    background: "#2c3e50",
    color: "#fff",
    marginTop: "20px"
  }
};