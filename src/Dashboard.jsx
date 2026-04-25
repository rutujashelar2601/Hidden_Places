import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

export default function Dashboard() {

  const [places, setPlaces] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const BASE_URL = "http://localhost:8080/places";

   useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.role.toLowerCase() !== "admin") {
      window.location.href = "/login";
    }

    loadPlaces();
  }, []);

  const loadPlaces = () => {
    axios.get(BASE_URL)
      .then(res => setPlaces(res.data))
      .catch(err => console.log(err));
  };

  // ❌ DELETE
  const handleDelete = (id) => {
    axios.delete(`${BASE_URL}/${id}`)
      .then(() => {
        alert("Deleted Successfully ❌");
        loadPlaces();
      });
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
      });
  };

  // 📊 Stats
  const totalPlaces = places.length;
  const totalCategories = [...new Set(places.map(p => p.category))].length;
  const highHidden = places.filter(p => p.hiddenScore > 80).length;

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>📊 Dashboard Overview</h2>

      {/* 🔥 Cards */}
      <div style={styles.cardGrid}>
        <div style={{ ...styles.card, backgroundColor: "#3498db" }}>
          <h3>Total Places</h3>
          <p style={styles.number}>{totalPlaces}</p>
        </div>

        <div style={{ ...styles.card, backgroundColor: "#2ecc71" }}>
          <h3>Categories</h3>
          <p style={styles.number}>{totalCategories}</p>
        </div>

        <div style={{ ...styles.card, backgroundColor: "#e67e22" }}>
          <h3>Top Hidden</h3>
          <p style={styles.number}>{highHidden}</p>
        </div>
      </div>

      {/* 📋 Table */}
      <div style={styles.tableContainer}>
        <h3>Recent Places</h3>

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
            {places.slice(0, 5).map(place => (
              <tr
                key={place.id}
                style={styles.row}
                onMouseEnter={(e) => e.currentTarget.style.background = "#f9f9f9"}
                onMouseLeave={(e) => e.currentTarget.style.background = "white"}
              >

                {editId === place.id ? (
                  <>
                    <td style={styles.td}>
                      <input name="name" value={editData.name} onChange={handleChange} />
                    </td>
                    <td style={styles.td}>
                      <input name="location" value={editData.location} onChange={handleChange} />
                    </td>
                    <td style={styles.td}>
                      <input name="category" value={editData.category} onChange={handleChange} />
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

  // 🔥 Cards
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px"
  },
  card: {
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    textAlign: "center"
  },
  number: {
    fontSize: "28px",
    fontWeight: "bold"
  },

  // 📋 Table
  tableContainer: {
    marginTop: "30px",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    textAlign: "left",
    padding: "12px",
    backgroundColor: "#f4f6f8",
    borderBottom: "2px solid #ddd"
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd"
  },
  row: {
    textAlign: "left",
    cursor: "pointer"
  },

  // 🔘 Buttons
  button: {
    padding: "6px 12px",
    margin: "2px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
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