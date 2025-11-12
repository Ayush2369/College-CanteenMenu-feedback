import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Feedback from './pages/Feedback';

// Updated admin imports 👇
import AdminLogin from './pages/Admin/AdminLogin';
import AddMenuItem from './pages/Admin/AddMenuItem';
import ViewFeedback from './pages/ViewFeedback';

function App() {
  return (
    <BrowserRouter>
      <header style={{ background: '#111827', color: '#fff', padding: '1rem' }}>
        <div className="container" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <h1 style={{ margin: 0 }}>Canteen</h1>
          <nav style={{ marginLeft: 'auto' }}>
            <Link to="/" style={{ color: '#fff', marginRight: 10 }}>Home</Link>
            <Link to="/menu" style={{ color: '#fff', marginRight: 10 }}>Menu</Link>
            <Link to="/feedback" style={{ color: '#fff', marginRight: 10 }}>Feedback</Link>
            <Link to="/admin" style={{ color: '#fff' }}>Admin</Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 20 }}>
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/feedback" element={<Feedback />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/add-menu" element={<AddMenuItem />} />
          <Route path="/admin/feedback" element={<ViewFeedback />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
