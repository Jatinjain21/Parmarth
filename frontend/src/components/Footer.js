// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <>
      <section className="footer">
        <div className="grid-wrapper">
          <div className="col-4 footer1">
            <span>
              <h1>
                <img src="/images/Logo.png" style={{ width: 45, height: 45 }} alt="Logo" />
                &nbsp;Parmarth
              </h1>
            </span>
            <div className="logos">
              <img src="/images/logo5.png" alt="logo5" />
              <img src="/images/logo1.png" alt="logo1" />
              <img src="/images/logo2.png" alt="logo2" />
              <img src="/images/logo3.png" alt="logo3" />
              <img src="/images/logo4.png" alt="logo4" />
            </div>
          </div>
          <div className="col-4 footer2">
            <h1>Get In Touch</h1>
            <a href="/about"><h3>About us</h3></a>
            <a href="/about"><h3>Our Mission</h3></a>
            <a href="/about"><h3>Contact Us</h3></a>
            <h3>How To Use</h3>
          </div>
          <div className="col-4 footer2">
            <h1>Employer</h1>
            <a href="/job-open"><h3>Post a Job</h3></a>
            <a href="/about"><h3>Help</h3></a>
            <h3>Chat With Us</h3>
            <h3>Grievances</h3>
          </div>
          <div className="col-4 footer2">
            <h1>Employee</h1>
            <a href="/profile"><h3>Profile</h3></a>
            <a href="/profile"><h3>Your Account</h3></a>
            <h3>Grievances</h3>
            <a href="/job"><h3>Find a Job</h3></a>
            <h3>Chat With Us</h3>
          </div>
        </div>
      </section>
      <footer id="copyright">
        <h3>Made by Team Parmarth @2026.</h3>
      </footer>
    </>
  );
}

export default Footer;