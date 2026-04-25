import React, { useState } from 'react';
import axios from 'axios';

export default function UserAddPlace() {

  const [place, setPlace] = useState({
    name: "",
    location: "",
    category: "",
    description: ""
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const BASE_URL = "http://localhost:8080/places";

  // 📝 INPUT CHANGE
  const handleChange = (e) => {
    setPlace({ ...place, [e.target.name]: e.target.value });
  };

  // 📸 FILE + PREVIEW
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // 🚀 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select an image ❗");
      return;
    }

    const formData = new FormData();
    formData.append("name", place.name);
    formData.append("location", place.location);
    formData.append("category", place.category);
    formData.append("description", place.description);
    formData.append("file", file);

    try {
      const res = await axios.post(`${BASE_URL}/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      console.log(res.data);

      alert("Place Added Successfully 🎉");

      // 🔄 RESET
      setPlace({
        name: "",
        location: "",
        category: "",
        description: ""
      });

      setFile(null);
      setPreview(null);

    } catch (err) {
      console.error(err);
      alert("Error while adding place ❌");
    }
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>📍 Add New Place</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          name="name"
          placeholder="Place Name"
          value={place.name}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={place.location}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <select
          name="category"
          value={place.category}
          onChange={handleChange}
          style={styles.input}
          required
        >
          <option value="">Select Category</option>
          <option>Hill Station</option>
          <option>Beach</option>
          <option>Temple</option>
          <option>Adventure</option>
          <option>City</option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={place.description}
          onChange={handleChange}
          style={styles.textarea}
        />

        {/* 📸 IMAGE */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={styles.input}
          required
        />

        {/* 🔥 PREVIEW */}
        {preview && (
          <div style={styles.previewBox}>
            <p>Image Preview:</p>
            <img src={preview} alt="Preview" style={styles.previewImg} />
          </div>
        )}

        <button type="submit" style={styles.button}>
          Add Place 🚀
        </button>

      </form>

    </div>
  );
}

// 🎨 STYLES
const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh"
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },

  form: {
    maxWidth: "420px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  textarea: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minHeight: "80px"
  },

  button: {
    padding: "12px",
    background: "linear-gradient(45deg, #3498db, #2980b9)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  previewBox: {
    textAlign: "center"
  },

  previewImg: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "10px",
    border: "1px solid #ccc"
  }
};