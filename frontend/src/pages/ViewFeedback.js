import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ViewFeedback.css';
import AdminNavbar from './Admin/AdminNavbar.js';

export default function ViewFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/feedback')
      .then(res => setFeedbacks(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <AdminNavbar />
      <div className="feedback-container">
        <h2>User Feedback</h2>
        {feedbacks.length === 0 ? (
          <p className="no-feedback">No feedback available</p>
        ) : (
          feedbacks.map((fb, index) => (
            <div className="feedback-card" key={index}>
              <h3>{fb.username}</h3>
              <p>{fb.comment}</p>
              <small>Rating: {fb.rating}/5</small>
            </div>
          ))
        )}
      </div>
    </>
  );
}
