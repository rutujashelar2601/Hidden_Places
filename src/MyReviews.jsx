import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash, FaStar } from "react-icons/fa";

export default function MyReviews() {

  const [reviews, setReviews] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const username = user?.username;

  const BASE_URL = "http://localhost:8080/reviews";

  useEffect(() => {
    loadMyReviews();
  }, []);

  const loadMyReviews = () => {
    axios.get(BASE_URL)
      .then(res => {
        const filtered = res.data.filter(r => r.name === username);
        setReviews(filtered);
      })
      .catch(err => console.log(err));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this review?")) return;

    axios.delete(`${BASE_URL}/${id}`)
      .then(() => {
        alert("Deleted ❌");
        loadMyReviews();
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>📝 My Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews found</p>
      ) : (
        <div style={styles.cardContainer}>
          {reviews.map(r => (
            <div key={r.id} style={styles.card}>
              <p>{r.message}</p>

              <div>
                {[...Array(r.rating)].map((_, i) => (
                  <FaStar key={i} color="#f39c12" />
                ))}
              </div>

              <button onClick={() => handleDelete(r.id)} style={styles.deleteBtn}>
                <FaTrash /> Delete
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

const styles = {
  container: { padding: "30px" },
  heading: { marginBottom: "20px" },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px"
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  deleteBtn: {
    marginTop: "10px",
    background: "#e74c3c",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};