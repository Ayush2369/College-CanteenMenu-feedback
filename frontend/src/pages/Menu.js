import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Menu.css';

export default function Menu() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/menu')
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="menu-container">
      <h2>Our Menu</h2>
      <div className="menu-grid">
        {items.map(item => (
          <div key={item._id} className="menu-card">
            {item.image && (
              <img src={`http://localhost:5000/uploads/${item.image}`} alt={item.name} />
            )}
            <div className="menu-card-content">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <div className="category-badge">{item.category}</div>
              {item.description && <p>{item.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
