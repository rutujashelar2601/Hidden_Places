import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddPlace() {

  const navigate = useNavigate();

  const [place, setPlace] = useState({
    name: "",
    location: "",
    category: "",
    description: "",
    latitude: "",
    longitude: "",
    hiddenScore: ""
  });

  const BASE_URL = "http://localhost:8080/places";

  const handleChange = (e) => {
    setPlace({ ...place, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(BASE_URL, place)
      .then(() => {
        alert("Place Added Successfully ✅");
        navigate("/dashboard");
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>
        <h2 style={styles.heading}>➕ Add New Place</h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          {/* Name */}
          <input
            name="name"
            placeholder="Place Name"
            onChange={handleChange}
            style={styles.input}
            required
          />

          {/* Location */}
          <input
            name="location"
            placeholder="Location"
            onChange={handleChange}
            style={styles.input}
            required
          />

          {/* Category Dropdown */}
          <select
            name="category"
            value={place.category}
            onChange={handleChange}
            style={styles.select}
            required
            onFocus={(e) => e.target.style.border = "1px solid #3498db"}
            onBlur={(e) => e.target.style.border = "1px solid #ccc"}
          >
            <option value="">Select Category</option>
            <option value="Fort">🏰 Fort</option>
            <option value="Temple">🛕 Temple</option>
            <option value="Cave">🪨 Cave</option>
            <option value="Museum">🏛 Museum</option>
            <option value="Waterfall">🌊 Waterfall</option>
            <option value="Historical Site">📍 Historical Site</option>
          </select>

          {/* Description */}
          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
            style={styles.textarea}
          />

          {/* Latitude */}
          <input
            name="latitude"
            placeholder="Latitude"
            onChange={handleChange}
            style={styles.input}
          />

          {/* Longitude */}
          <input
            name="longitude"
            placeholder="Longitude"
            onChange={handleChange}
            style={styles.input}
          />

          {/* Hidden Score */}
          <input
            name="hiddenScore"
            placeholder="Hidden Score (0-100)"
            onChange={handleChange}
            style={styles.input}
          />

          {/* Submit Button */}
          <button
            type="submit"
            style={styles.button}
            onMouseEnter={(e) => e.target.style.background = "#2980b9"}
            onMouseLeave={(e) => e.target.style.background = "#3498db"}
          >
            Add Place
          </button>

        </form>
      </div>

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f4f6f8"
  },
  card: {
    width: "400px",
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  textarea: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minHeight: "80px",
    fontSize: "14px"
  },
  select: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    backgroundColor: "#fff",
    cursor: "pointer"
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#3498db",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  }
};