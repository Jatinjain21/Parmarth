// src/pages/EditProfile.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/index.css';
import '../styles/stylet.css';

function EditProfile() {
  const [form, setForm] = useState({
    email: '',
    contactNumber: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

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
        setForm({
          email: res.data.email || '',
          contactNumber: res.data.contactNumber || '',
        });
      } catch (err) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const token = localStorage.getItem('token');
    try {
      await axios.put('http://localhost:5000/api/profile', form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Profile updated successfully!');
      setTimeout(() => navigate('/profile'), 1500);
    } catch (err) {
      setMessage('Failed to update profile');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <Navbar />
      <h1 className="about_us_heading">Edit <span>Profile</span></h1>
      <div className="edit_profle_main_conatiner company_main_content container-xxl">
        <section className="job_open_job_info">
          <h1 className="edit_profile_heading">Edit Profile</h1>
          <form onSubmit={handleSubmit}>
            <div className="job_open_section_main_table">
              <div className="job_open_content_type_two">
                <h2>Email</h2>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="job_open_content"
                />
              </div>
              <div className="job_open_content_type_two">
                <h2>Contact Number</h2>
                <input
                  type="text"
                  name="contactNumber"
                  value={form.contactNumber}
                  onChange={handleChange}
                  placeholder="Your Contact Number"
                  className="job_open_content"
                />
              </div>
            </div>
            <div className="job_open_content_type_button">
              <button type="submit" className="job_open_content_submit_btn">Save Changes</button>
            </div>
          </form>
          {message && <p>{message}</p>}
        </section>
      </div>
      <Footer />
    </>
  );
}

export default EditProfile;