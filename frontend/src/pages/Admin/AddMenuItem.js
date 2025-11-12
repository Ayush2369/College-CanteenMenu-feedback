import React, { useState } from 'react';
import './AddMenu.css';
import axios from 'axios';
import AdminNavbar from './AdminNavbar';

export default function AddMenu() {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    image: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('category', formData.category);
    data.append('price', formData.price);
    data.append('description', formData.description);
    if (formData.image) data.append('image', formData.image);

    try {
      await axios.post('http://localhost:5000/api/menu', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Menu item added successfully!');
      setFormData({ name: '', category: '', price: '', description: '', image: null });
    } catch (error) {
      console.error(error);
      alert('Error adding item');
    }
  };

  return (
    <>
      <AdminNavbar />
      <div className="add-menu-container">
        <h2>Add Menu Item</h2>
        <form className="add-menu-form" onSubmit={handleSubmit}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Category:</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <label>Price:</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <label>Description:</label>
          <textarea
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
          />

          <label>Image:</label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            accept="image/*"
          />

          <button type="submit">Add Item</button>
        </form>
      </div>
    </>
  );
}
