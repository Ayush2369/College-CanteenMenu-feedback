import React, { useState } from 'react';
import axios from 'axios';
import './Feedback.css';

export default function Feedback() {
  const [username, setUsername] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/feedback', {
        username,
        rating: Number(rating), // Important: ensure rating is a number
        comment,
      });
      alert(res.data.message);
      setUsername('');
      setRating(5);
      setComment('');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Error submitting feedback');
    }
  };

  return (
    <div className="feedback-container">
      <h2>Feedback</h2>
      <form className="feedback-form" onSubmit={submit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Rating (1-5):</label>
          <input
            type="number"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))} // convert string to number
            min="1"
            max="5"
            required
          />
        </div>
        <div>
          <label>Comment:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
          ></textarea>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
