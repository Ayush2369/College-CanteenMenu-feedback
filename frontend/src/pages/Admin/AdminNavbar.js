import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored token (if using authentication)
    localStorage.removeItem('adminToken');

    // Redirect back to login page
    navigate('/admin');
  };

  return (
    <header style={{ background: '#111827', color: '#fff', padding: '1rem' }}>
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h2 style={{ margin: 0 }}>Admin Panel</h2>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Link to="/admin/add-menu" style={{ color: '#fff', textDecoration: 'none' }}>
            Add Menu
          </Link>
          <Link to="/admin/feedback" style={{ color: '#fff', textDecoration: 'none' }}>
            View Feedback
          </Link>

          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
