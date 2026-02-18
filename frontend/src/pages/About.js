// src/pages/About.js
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/index.css';
import '../styles/stylet.css';

function About() {
  return (
    <>
      <Navbar />
      <div className="about_us_main_content">
        <div className="container-fluid about_us_content">
          <h1 className="about_us_heading">About<span> Us</span></h1>
          <div className="about_us_des">
            <p>
              Parmarth is a project that aims to provide employment opportunities
              for persons with different types of disabilities. Society has had a
              reflectance towards people with disabilities and has had
              reservations about them becoming self-sufficient parts of the
              community.<br /><br />
              This idea comes from a very personal space for us, as seeing the
              plight of people with being unable to express themselves in the
              corporate world is very saddening; there are not a lot of resources
              for the same.
            </p>
          </div>
        </div>
        <div className="about_us_images_container">
          <img src="/images/about_us_image_three.png" alt="" />
          <img src="/images/about_us_image_two.png" alt="" />
          <img className="about_us_image_overlap" src="/images/about_us_image_one.png" alt="" />
        </div>
        <div className="our_mission_content">
          <h1 className="about_us_heading">Our<span> Mission</span></h1>
          <div className="about_us_des">
            <p style={{ fontSize: 20 }}>
              Employment means being committed to participation in an activity
              with others and an occupational identity. For people with a
              disability, such aspects are even more important, largely because
              these individuals have become an increasingly marginalized group in
              contemporary working life, with its great demands for education,
              flexibility, and productivity.
              <br /><br />
              At Parmarth, we intend to support people with disability by giving
              them opportunities rather than sympathy. They want to feel that they
              are needed by others and that what they do is meaningful, in both
              their own eyes and in the eyes of others. We want to give them this
              opportunity to show their potential.
            </p>
          </div>
        </div>
        <div className="how_to_use">
          <h1 className="about_us_heading">How to<span> Use</span>?</h1>
          <div className="how_to_use_content">
            <div>
              <div><img src="/images/how_to_use_one.svg" alt="" /></div>
              <div><h1>Get discovered</h1></div>
              <div>
                <p>
                  Become searchable by top companies in your domain. Companies
                  search for candidate CVs directly for open positions.
                </p>
              </div>
            </div>
            <div>
              <div><img src="/images/how_to_use_two.svg" alt="" /></div>
              <div><h1>Get contacted</h1></div>
              <div>
                <p>
                  Let companies reach you directly without any hassle. Companies
                  contact candidates & schedule interviews.
                </p>
              </div>
            </div>
            <div>
              <div><img src="/images/how_to_use_three.svg" alt="" /></div>
              <div><h1>Get hired</h1></div>
              <div>
                <p>
                  Get hired effortlessly by letting companies reach you. 70% of
                  companies hire candidates without posting jobs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;