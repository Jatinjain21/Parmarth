// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import Notifications from './Notifications';

function Navbar() {
  const { toggleNotifications, notifications } = useAccessibility();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav>
      <Link className="active" to="/home">
        <img src="/images/Frame 415.png" className="logo" alt="Parmarth" />
      </Link>
      <ul className="nav-links">
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/job">Jobs</Link></li>
        <li>
          <Link to="/job-open">
            <button className="btn bg-white">Post a job</button>
          </Link>
        </li>
        <li onClick={toggleNotifications} style={{ cursor: 'pointer', position: 'relative' }}>
          <i className="far fa-bell"></i>
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              backgroundColor: 'red',
              color: 'white',
              borderRadius: '50%',
              padding: '2px 5px',
              fontSize: '10px',
              fontWeight: 'bold'
            }}>
              {unreadCount}
            </span>
          )}
        </li>
      </ul>
      <Link to="/profile">
        <img src="/images/profile (1).png" alt="Profile" />
      </Link>
      <div className="menu-btn">
        <i className="fas fa-bars"></i>
      </div>
      <Notifications />
    </nav>
  );
}

export default Navbar;