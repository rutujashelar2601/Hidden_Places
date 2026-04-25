import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function SearchPlace() {

  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8080/places";

  useEffect(() => {
    loadPlaces();
  }, []);

  // 📥 LOAD ALL PLACES
  const loadPlaces = () => {
    axios.get(BASE_URL)
      .then(res => setPlaces(res.data))
      .catch(err => console.log(err));
  };

  // 🔍 SEARCH FILTER
  const filteredPlaces = places.filter(p =>
    (p.name?.toLowerCase().includes(search.toLowerCase())) ||
    (p.location?.toLowerCase().includes(search.toLowerCase())) ||
    (p.category?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={styles.page}>

      {/* 🔍 HEADER */}
      <div style={styles.header}>
        <h2>🌍 Explore Places</h2>

        <input
          type="text"
          placeholder="Search by name, location or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchBox}
        />
      </div>

      {/* 📍 PLACES GRID */}
      <div style={styles.grid}>

        {filteredPlaces.length === 0 ? (
          <p>No places found 😢</p>
        ) : (
          filteredPlaces.map(place => (

            <div key={place.id} style={styles.card}>

              {/* 🖼 IMAGE */}
              <img
                src={`http://localhost:8080/${place.imagePath}`}
                alt={place.name}
                style={styles.image}
              />

              {/* DETAILS */}
              <div style={styles.content}>

                <h3>{place.name}</h3>
                <p>📍 {place.location}</p>
                <p>🏷 Category: {place.category}</p>
                <p style={styles.desc}>{place.description}</p>

                {/* ⭐ ACTIONS */}
                <button
                  style={styles.reviewBtn}
                  onClick={() => navigate(`/review/${place.id}/${place.name}`)}
                >
                  ⭐ Give Review
                </button>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

// 🎨 STYLES (PROFESSIONAL UI)
const styles = {

  page: {
    padding: "20px",
    background: "#f4f6f9",
    minHeight: "100vh"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "10px"
  },

  searchBox: {
    padding: "10px",
    width: "300px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "0.3s",
    cursor: "pointer"
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover"
  },

  content: {
    padding: "15px"
  },

  desc: {
    fontSize: "13px",
    color: "#555",
    marginTop: "5px",
    marginBottom: "10px"
  },

  reviewBtn: {
    padding: "8px 12px",
    background: "#f39c12",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%"
  }
};