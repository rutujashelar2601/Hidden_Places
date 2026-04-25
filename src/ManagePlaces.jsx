import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

export default function ManagePlaces() {

  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const BASE_URL = "http://localhost:8080/places";

  useEffect(() => {
    loadPlaces();
  }, []);

  // 📥 LOAD ALL
  const loadPlaces = () => {
    axios.get(BASE_URL)
      .then(res => setPlaces(res.data))
      .catch(err => console.log(err));
  };

  // 🔍 MULTI SEARCH (NAME → LOCATION → CATEGORY)
  const handleSearch = () => {
    if (search.trim() === "") {
      loadPlaces();
      return;
    }

    // 1️⃣ NAME SEARCH
    axios.get(`${BASE_URL}/search/name?name=${search}`)
      .then(res => {
        if (res.data.length > 0) {
          setPlaces(res.data);
        } else {

          // 2️⃣ LOCATION SEARCH
          axios.get(`${BASE_URL}/search/location?location=${search}`)
            .then(res2 => {
              if (res2.data.length > 0) {
                setPlaces(res2.data);
              } else {

                // 3️⃣ CATEGORY SEARCH
                axios.get(`${BASE_URL}/search/category?category=${search}`)
                  .then(res3 => {
                    setPlaces(res3.data);
                  })
                  .catch(err => console.log(err));

              }
            })
            .catch(err => console.log(err));

        }
      })
      .catch(err => console.log(err));
  };

  // 🔄 RESET
  const handleReset = () => {
    setSearch("");
    loadPlaces();
  };

  // ❌ DELETE
  const handleDelete = (id) => {
    axios.delete(`${BASE_URL}/${id}`)
      .then(() => {
        alert("Deleted Successfully ❌");
        loadPlaces();
      })
      .catch(err => console.log(err));
  };

  // ✏️ EDIT
  const handleEdit = (place) => {
    setEditId(place.id);
    setEditData(place);
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // 💾 UPDATE
  const handleUpdate = (id) => {
    axios.put(`${BASE_URL}/${id}`, editData)
      .then(() => {
        alert("Updated Successfully ✏️");
        setEditId(null);
        loadPlaces();
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>📍 Manage Places</h2>

      {/* 🔍 SEARCH BAR */}
      <div style={styles.searchBox}>

        <input
          type="text"
          placeholder="Search by Name / Location / Category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <button style={styles.searchBtn} onClick={handleSearch}>
          🔍 Search
        </button>

        <button style={styles.resetBtn} onClick={handleReset}>
          🔄 Reset
        </button>

      </div>

      {/* 📋 TABLE */}
      <table style={styles.table}>

        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Location</th>
            <th style={styles.th}>Category</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {places.map(place => (
            <tr key={place.id}>

              {editId === place.id ? (
                <>
                  <td style={styles.td}>
                    <input
                      name="name"
                      value={editData.name}
                      onChange={handleChange}
                      style={styles.editInput}
                    />
                  </td>

                  <td style={styles.td}>
                    <input
                      name="location"
                      value={editData.location}
                      onChange={handleChange}
                      style={styles.editInput}
                    />
                  </td>

                  <td style={styles.td}>
                    <input
                      name="category"
                      value={editData.category}
                      onChange={handleChange}
                      style={styles.editInput}
                    />
                  </td>

                  <td style={styles.td}>
                    <button
                      style={{ ...styles.button, ...styles.saveBtn }}
                      onClick={() => handleUpdate(place.id)}
                    >
                      <FaSave /> Save
                    </button>

                    <button
                      style={{ ...styles.button, ...styles.cancelBtn }}
                      onClick={() => setEditId(null)}
                    >
                      <FaTimes /> Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td style={styles.td}>{place.name}</td>
                  <td style={styles.td}>{place.location}</td>
                  <td style={styles.td}>{place.category}</td>

                  <td style={styles.td}>
                    <button
                      style={{ ...styles.button, ...styles.editBtn }}
                      onClick={() => handleEdit(place)}
                    >
                      <FaEdit /> Edit
                    </button>

                    <button
                      style={{ ...styles.button, ...styles.deleteBtn }}
                      onClick={() => handleDelete(place.id)}
                    >
                      <FaTrash /> Delete
                    </button>
                  </td>
                </>
              )}

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },
  heading: {
    marginBottom: "20px"
  },

  // 🔍 SEARCH
  searchBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap"
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    width: "280px"
  },
  searchBtn: {
    padding: "10px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },
  resetBtn: {
    padding: "10px",
    backgroundColor: "#7f8c8d",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  // 📋 TABLE
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    padding: "12px",
    backgroundColor: "#f4f6f8",
    textAlign: "left",
    borderBottom: "2px solid #ddd"
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd"
  },

  // ✏️ EDIT INPUT
  editInput: {
    padding: "6px",
    width: "100%",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },

  // 🔘 BUTTONS
  button: {
    padding: "6px 10px",
    margin: "2px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "5px"
  },
  editBtn: {
    backgroundColor: "#3498db",
    color: "white"
  },
  deleteBtn: {
    backgroundColor: "#e74c3c",
    color: "white"
  },
  saveBtn: {
    backgroundColor: "#2ecc71",
    color: "white"
  },
  cancelBtn: {
    backgroundColor: "#7f8c8d",
    color: "white"
  }
};