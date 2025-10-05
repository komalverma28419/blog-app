import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { token, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">Blog App</Link>
      </div>
      <div className="navbar-right">
        <ul className="navbar-links">
          {token ? (
            // If user is logged in
            <>
              <li><Link to="/create-post">Create Post</Link></li>
              <li><button onClick={logout} className="logout-button">Logout</button></li>
            </>
          ) : (
            // If user is logged out
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;