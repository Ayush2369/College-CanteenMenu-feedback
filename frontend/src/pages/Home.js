import React from 'react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      <h2>Welcome to the Canteen Digital Menu</h2>
      <p>Browse the menu, place orders, and leave feedback. Experience the convenience of our digital canteen at your fingertips.</p>
      <a href="/menu" className="btn">Explore Menu</a>
    </div>
  );
}
