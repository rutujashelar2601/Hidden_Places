import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function UDash() {

  const [places, setPlaces] = useState([]);
  const [searchType, setSearchType] = useState("name");
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const BASE_URL = "http://localhost:8080/places";

  useEffect(() => {
    loadAllPlaces();
  }, []);

  const loadAllPlaces = () => {
    axios.get(BASE_URL)
      .then(res => setPlaces(res.data))
      .catch(err => console.log(err));
  };

  const handleSearch = () => {
    if (!searchValue) return loadAllPlaces();

    axios.get(`${BASE_URL}/search/${searchType}?${searchType}=${searchValue}`)
      .then(res => setPlaces(res.data))
      .catch(err => console.log(err));
  };

  const handleReset = () => {
    setSearchValue("");
    loadAllPlaces();
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div style={styles.page}>

      {/* 🌈 HERO SECTION */}
      <div style={styles.hero}>
        <h1>🌍 Explore the World</h1>
        <p>Welcome {user?.username} ✨ Discover amazing places near you</p>
      </div>

      {/* 🔍 SEARCH */}
      <div style={styles.searchBar}>
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          style={styles.input}
        >
          <option value="name">Name</option>
          <option value="location">Location</option>
          <option value="category">Category</option>
        </select>

        <input
          placeholder="Search places..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSearch} style={styles.btnBlue}>Search</button>
        <button onClick={handleReset} style={styles.btnGray}>Reset</button>
      </div>

      {/* 🏝️ CARDS */}
      <div style={styles.grid}>

        {places.map(place => (
          <div key={place.id} style={styles.card}>

            <img
              src={`http://localhost:8080/places/image/${place.image}`}
              alt={place.name}
              style={styles.image}
            />

            <h3>{place.name}</h3>
            <p>📍 {place.location}</p>
            <p>🏷 {place.category}</p>

          <button
  onClick={() => navigate(`/review/${place.id}/${place.name}`)}
  style={styles.reviewBtn}
>
  ⭐ Review
</button>

          </div>
        ))}

      </div>

    </div>
  );
}

//  STYLES
const styles = {

  page: {
    padding: "20px",
    background: "linear-gradient(to right, #eef2f3, #ffffff)",
    minHeight: "100vh",
    fontFamily: "Arial"
  },

  hero: {
    textAlign: "center",
    marginBottom: "25px",
    padding: "20px",
    borderRadius: "15px",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    color: "#fff",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)"
  },

  searchBar: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "25px"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none"
  },

  btnBlue: {
    padding: "10px 15px",
    background: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  btnGray: {
    padding: "10px 15px",
    background: "#95a5a6",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "#fff",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    transition: "0.3s",
    textAlign: "center",
    paddingBottom: "10px"
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover"
  },

  reviewBtn: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#f39c12",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    cursor: "pointer"
  },

  footer: {
    marginTop: "30px",
    textAlign: "center"
  },

  logoutBtn: {
    padding: "10px 20px",
    background: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};