import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/index.css';

function Profile() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No token found, please login');
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get('http://localhost:5000/api/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <Navbar />
      <section className="profile-section">
        <div className="container">
          <div className="profile-card">
            <h2>My Profile</h2>
            {user.avatar && <img className="profile-avatar" src={`http://localhost:5000/uploads/${user.avatar}`} alt="Profile" />}
            <div className="profile-details">
              <div className="detail-item"><strong>Name:</strong> {user.name}</div>
              <div className="detail-item"><strong>Username:</strong> {user.username}</div>
              <div className="detail-item"><strong>Email:</strong> {user.email}</div>
              <div className="detail-item"><strong>Disability:</strong> {user.disability}</div>
              <div className="detail-item"><strong>Contact Number:</strong> {user.contactNumber || 'Not provided'}</div>
              <div className="detail-item"><strong>Date of Birth:</strong> {user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : 'Not provided'}</div>
              <div className="detail-item"><strong>Gender:</strong> {user.gender || 'Not provided'}</div>
            </div>
            <Link to="/edit-profile">
              <button className="edit-btn">Edit Profile</button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Profile;