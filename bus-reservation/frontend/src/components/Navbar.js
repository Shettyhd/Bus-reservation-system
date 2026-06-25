import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🚌 <span>Bus</span>Yatra
      </Link>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/search" className="nav-link">Search Buses</Link>
        {user ? (
          <>
            <Link to="/my-bookings" className="nav-link">My Bookings</Link>
            <span className="nav-link" style={{ color: 'rgba(255,255,255,0.5)', cursor: 'default' }}>
              Hi, {user.name.split(' ')[0]}
            </span>
            <button onClick={handleLogout} className="nav-link btn-nav" style={{ background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link btn-nav">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
