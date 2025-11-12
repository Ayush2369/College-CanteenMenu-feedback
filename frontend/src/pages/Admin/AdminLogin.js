import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@canteen.com');
  const [password, setPassword] = useState('123456');
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      alert('Login successful!');
      navigate('/admin/add-menu');
    } catch (err) {
      console.error(err);
      alert('Invalid login');
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin Login</h2>
      <form className="admin-form" onSubmit={login}>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
