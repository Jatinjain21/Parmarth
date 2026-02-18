import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import '../styles/signIn.css';
import '../styles/signUp.css';
import { useNavigate, Link } from 'react-router-dom';

function SignUp() {
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    disability: '',
    dateOfBirth: '',
    gender: '',
    profilePhoto: null,
  });
  const [message, setMessage] = useState('');
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.addEventListener('loadedmetadata', () => setVideoReady(true));
    }
  }, [stream]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, profilePhoto: e.target.files[0] });
    setCapturedImage(URL.createObjectURL(e.target.files[0]));
  };

  const handleTakePhoto = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      setVideoReady(false);
    } catch (err) {
      console.error('Camera access error:', err);
      setMessage(`Camera access denied: ${err.message}`);
    }
  };

  const handleCapture = () => {
    if (!videoRef.current || videoRef.current.videoWidth === 0) {
      setMessage('Please wait for the camera to load.');
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg');
    setCapturedImage(dataUrl);
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'live-photo.jpg', { type: 'image/jpeg' });
        setForm({ ...form, profilePhoto: file });
      }
    });
    stream.getTracks().forEach(track => track.stop());
    setStream(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const formData = new FormData();
    Object.keys(form).forEach(key => {
      if (form[key]) {
        formData.append(key, form[key]);
      }
    });
    try {
      const res = await axios.post('http://localhost:5000/api/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      localStorage.setItem('token', res.data.token);
      setMessage('Registration successful! You can now log in.');
      setTimeout(() => navigate('/home'), 1500);
    } catch (err) {
      setMessage(
        err.response?.data?.message || 'Registration failed. Try again.'
      );
    }
  };

  return (
    <section className="Form my-2 mx-3">
      <div className="container">
        <div className="row no-gutters">
          <div className="col-lg-5">
            <img src="/images/Register.png" className="img-fluid welcome" alt="welcome" />
          </div>
          <div className="col-md-5 px-2 pt-3">
            <img src="/images/parmarth.png" className="img-fluid logo" alt="Parmarth Logo" />
            <div className="separate">
              <h4>Register</h4>
              <p style={{ fontWeight: 'bold' }}>Explore and Find a job that suits you</p>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="col-lg-10">
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      name="name"
                      className="form-control my-2 p-3"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <input
                      type="text"
                      placeholder="Enter Username"
                      name="username"
                      className="form-control my-2 p-3"
                      value={form.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <input
                      type="email"
                      placeholder="Enter Email-address"
                      name="email"
                      className="form-control my-2 p-3"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <input
                      type="password"
                      placeholder="Enter password"
                      name="password"
                      className="form-control my-2 p-3"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <select
                      name="disability"
                      className="form-control my-2 p-3"
                      value={form.disability}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select Disability Category</option>
                      <option value="Visually Impaired">Visually Impaired</option>
                      <option value="Hard Of Hearing">Hard Of Hearing</option>
                      <option value="Wheelchair Bound">Wheelchair Bound</option>
                      <option value="Dumb And Deaf">Dumb And Deaf</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <input
                      type="date"
                      name="dateOfBirth"
                      className="form-control my-2 p-3"
                      value={form.dateOfBirth}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <select
                      name="gender"
                      className="form-control my-2 p-3"
                      value={form.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <label>Profile Photo</label>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="form-control my-2 p-3" />
                    <button type="button" onClick={handleTakePhoto} className="btn1 mt-2">Take Live Photo</button>
                    <div className="camera-preview mt-3" style={{ border: '2px solid #ccc', padding: '10px', maxWidth: '420px' }}>
                      {stream && (
                        <div>
                          <video ref={videoRef} autoPlay muted style={{ width: '100%', maxWidth: '400px', display: videoReady ? 'block' : 'none' }} />
                          {!videoReady && <p>Loading camera...</p>}
                          {videoReady && <button type="button" onClick={handleCapture} className="btn1 mt-2">Capture</button>}
                        </div>
                      )}
                      {capturedImage && !stream && (
                        <div>
                          <img src={capturedImage} alt="Captured" style={{ width: '100%', maxWidth: '400px' }} />
                          <p>Captured successfully!</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <button type="submit" className="btn1 mt-3 mb-3">Register</button>
                  </div>
                </div>
                {message && <p>{message}</p>}
                <p>Already have an account? <Link to="/">Login Here</Link></p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SignUp;