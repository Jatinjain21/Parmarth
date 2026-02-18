import React from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import '../styles/accessibility.css';

const Notifications = () => {
  const { notificationsOpen, setNotificationsOpen, notifications } = useAccessibility();

  if (!notificationsOpen) return null;

  return (
    <div className="help-guide-overlay">
      <div className="help-guide-container" style={{ height: '70vh', maxWidth: '600px' }}>
        <div className="help-guide-header">
          <h2>Notifications</h2>
          <button className="close-help-btn" onClick={() => setNotificationsOpen(false)} aria-label="Close Notifications">×</button>
        </div>
        
        <div className="help-guide-content">
          {notifications.length === 0 ? (
            <p className="no-notifications">No notifications yet.</p>
          ) : (
            <div className="notification-list">
              {notifications.map((note) => (
                <div key={note.id} className="notification-item">
                  <div className="notification-header">
                    <strong>{note.title}</strong>
                    <span className="notification-date">{note.date}</span>
                  </div>
                  <p>{note.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;