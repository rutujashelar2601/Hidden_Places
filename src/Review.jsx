import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Review() {

  const { id, name } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [reviews, setReviews] = useState([]);

  const [review, setReview] = useState({
    message: "",
    rating: ""
  });

  const REVIEW_URL = "http://localhost:8080/reviews";

  useEffect(() => {
    loadReviews();
  }, []);

  // 🔥 LOAD REVIEWS (SAFE FILTER)
  const loadReviews = () => {
    axios.get(REVIEW_URL)
      .then(res => {

        console.log("ALL REVIEWS:", res.data);

        const filtered = res.data.filter(
          r => Number(r.placeId) === Number(id)
        );

        setReviews(filtered);
      })
      .catch(err => console.log(err));
  };

  // ✍️ INPUT CHANGE
  const handleChange = (e) => {
    setReview({ ...review, [e.target.name]: e.target.value });
  };

  // ➕ ADD REVIEW
  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      name: user?.username,
      message: review.message,
      rating: review.rating,
      placeId: Number(id),
      placeName: name
    };

    axios.post(REVIEW_URL, data)
      .then(() => {

        alert("Review Added ⭐");

        // reset form
        setReview({ message: "", rating: "" });

        // 🔥 IMPORTANT: reload from backend
        loadReviews();

      })
      .catch(err => console.log(err));
  };

  return (
    <div style={styles.page}>

      {/* 🔙 BACK */}
      <button onClick={() => navigate(-1)} style={styles.backBtn}>
        🔙 Back
      </button>

      {/* PLACE INFO */}
      <div style={styles.placeBox}>
        <h2>📍 {name}</h2>
        <p>⭐ Reviews for this place</p>
      </div>

      <div style={styles.container}>

        {/*  FORM */}
        <div style={styles.formBox}>

          <h3>⭐ Add Review</h3>

          <form onSubmit={handleSubmit} style={styles.form}>

            <textarea
              name="message"
              placeholder="Write your experience..."
              value={review.message}
              onChange={handleChange}
              required
              style={styles.input}
            />

            <input
              name="rating"
              placeholder="Rating (1-5)"
              value={review.rating}
              onChange={handleChange}
              required
              style={styles.input}
            />

            <button type="submit" style={styles.btn}>
              Submit 
            </button>

          </form>

        </div>

        {/* REVIEWS LIST */}
        <div style={styles.reviewBox}>

          <h3>📝 All Reviews</h3>

          {reviews.length === 0 ? (
            <p>No reviews yet 😢</p>
          ) : (
            reviews.map(r => (
              <div key={r.id} style={styles.card}>

                <h4>👤 {r.name}</h4>
                <p>{r.message}</p>
                <p>⭐ Rating: {r.rating}/5</p>

              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}

// STYLES
const styles = {

  page: {
    padding: "20px",
    background: "#f4f6f9",
    minHeight: "100vh"
  },

  backBtn: {
    padding: "8px 12px",
    background: "#34495e",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "15px"
  },

  placeBox: {
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    padding: "15px",
    borderRadius: "10px",
    color: "#fff",
    marginBottom: "20px"
  },

  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },

  formBox: {
    flex: "1",
    minWidth: "300px",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  reviewBox: {
    flex: "1",
    minWidth: "300px",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  btn: {
    padding: "10px",
    background: "#f39c12",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  card: {
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #eee",
    borderRadius: "8px",
    background: "#fafafa"
  }
};