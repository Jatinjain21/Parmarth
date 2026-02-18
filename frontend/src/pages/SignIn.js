import React, { useState } from 'react';
import axios from 'axios';
import '../styles/signIn.css';
import { useNavigate, Link } from 'react-router-dom';

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setMessage('Login successful!');
      navigate('/home');
    } catch (err) {
      setMessage(
        err.response?.data?.message || 'Login failed. Please check your credentials.'
      );
    }
  };

  return (
    <section className="Form my-2 mx-3">
      <div className="container">
        <div className="row no-gutters">
          <div className="col-lg-5">
            <img src="/images/Welcome.png" className="img-fluid welcome" alt="welcome" />
          </div>
          <div className="col-md-5 px-2 pt-3">
            <img src="/images/parmarth.png" className="img-fluid logo" alt="Parmarth Logo" />
            <div className="separate">
              <h4>Login</h4>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="col-lg-10">
                    <input
                      type="email"
                      placeholder="Enter Email-address"
                      name="email"
                      id="email"
                      className="form-control my-2 p-3"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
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
                      id="password"
                      className="form-control my-2 p-3"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="col-lg-10">
                    <button type="submit" className="btn1 mt-3 mb-3">Login</button>
                  </div>
                </div>
                {message && <p>{message}</p>}
                <p>Don't have an account? <Link to="/signUp">Register Here</Link></p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SignIn;