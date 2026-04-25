import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {

  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const BASE_URL = "http://localhost:8080/places";

  useEffect(() => {
    loadPlaces();
  }, []);

  const loadPlaces = () => {
    axios.get(BASE_URL)
      .then(res => setPlaces(res.data))
      .catch(err => console.log(err));
  };

  // 🔍 SEARCH
  const handleSearch = () => {
    if (search === "") {
      loadPlaces();
    } else {
      axios.get(`${BASE_URL}/search/name?name=${search}`)
        .then(res => setPlaces(res.data))
        .catch(err => console.log(err));
    }
  };

  // ❌ DELETE
  const handleDelete = (id) => {
    axios.delete(`${BASE_URL}/${id}`)
      .then(() => {
        alert("Deleted Successfully ❌");
        loadPlaces();
      });
  };

  // ✏️ EDIT BUTTON CLICK
  const handleEdit = (place) => {
    setEditId(place.id);
    setEditData(place);
  };

  // ✏️ HANDLE CHANGE
  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // ✅ UPDATE (PUT)
  const handleUpdate = (id) => {
    axios.put(`${BASE_URL}/${id}`, editData)
      .then(() => {
        alert("Updated Successfully ✏️");
        setEditId(null);
        loadPlaces();
      });
  };

  return (
    <div>
      <h2>Hidden Historical Places</h2>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search place..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {/* 📋 LIST */}
      {places.map(place => (
        <div key={place.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>

          {editId === place.id ? (
            <>
              {/* ✏️ EDIT FORM */}
              <input name="name" value={editData.name} onChange={handleEditChange} /><br />
              <input name="location" value={editData.location} onChange={handleEditChange} /><br />
              <input name="category" value={editData.category} onChange={handleEditChange} /><br />
              <input name="description" value={editData.description} onChange={handleEditChange} /><br />

              <button onClick={() => handleUpdate(place.id)}>Update</button>
              <button onClick={() => setEditId(null)}>Cancel</button>
            </>
          ) : (
            <>
              {/* 📄 DISPLAY */}
              <h3>{place.name}</h3>
              <p><b>Location:</b> {place.location}</p>
              <p><b>Category:</b> {place.category}</p>
              <p>{place.description}</p>

              {/* ACTION BUTTONS */}
              <button onClick={() => handleEdit(place)}>Edit</button>
              <button onClick={() => handleDelete(place.id)}>Delete</button>
            </>
          )}

        </div>
      ))}
    </div>
  );
}