import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash } from "react-icons/fa";

export default function AdminReview() {

  const [reviews, setReviews] = useState([]);

  const BASE_URL = "http://localhost:8080/reviews";

  useEffect(() => {
    loadReviews();
  }, []);

  // 📥 LOAD REVIEWS
  const loadReviews = () => {
    axios.get(BASE_URL)
      .then(res => setReviews(res.data))
      .catch(err => console.log(err));
  };

  // ❌ DELETE REVIEW
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      axios.delete(`${BASE_URL}/${id}`)
        .then(() => {
          alert("Review deleted ❌");
          loadReviews();
        })
        .catch(err => console.log(err));
    }
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>⭐ Manage Reviews (Admin)</h2>

      {/* 📋 TABLE */}
      <table style={styles.table}>

        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Message</th>
            <th style={styles.th}>Rating</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {reviews.length === 0 ? (
            <tr>
              <td colSpan="5" style={styles.noData}>
                No reviews found
              </td>
            </tr>
          ) : (
            reviews.map(r => (
              <tr key={r.id}>

                <td style={styles.td}>{r.id}</td>
                <td style={styles.td}>{r.name}</td>
                <td style={styles.td}>{r.message}</td>
                <td style={styles.td}>⭐ {r.rating}</td>

                <td style={styles.td}>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(r.id)}
                  >
                    <FaTrash /> Delete
                  </button>
                </td>

              </tr>
            ))
          )}
        </tbody>

      </table>

    </div>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    padding: "20px"
  },
  heading: {
    marginBottom: "20px"
  },

  // TABLE
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  th: {
    padding: "12px",
    backgroundColor: "#2c3e50",
    color: "white",
    textAlign: "left"
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd"
  },

  // DELETE BUTTON
  deleteBtn: {
    padding: "6px 10px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "5px"
  },

  // NO DATA
  noData: {
    textAlign: "center",
    padding: "20px"
  }
};