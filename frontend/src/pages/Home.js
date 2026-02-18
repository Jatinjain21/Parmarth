// src/pages/Home.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/index.css';
import '../styles/stylet.css';

function Home() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/job', { state: { jobSearch: search, jobSearchLocation: location } });
  };

  return (
    <>
      <Navbar />
      {/* Hero Section Start */}
      <div className="hero">
        <div className="content">
          <div className="box1">
            <img src="/images/Group 400.svg" alt="Group" />
          </div>
          <div className="box2">
            <h1 style={{ textAlign: 'center' }}>Get The <span className="mainh-blue">Chance</span><br />You Deserve</h1>
            <form onSubmit={handleSearch}>
              <div className="user-inputs">
                <div className="box">
                  <input type="text" name="jobSearch" placeholder="Search your job" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <div className="box">
                  <input type="text" name="jobSearchLocation" placeholder="Search in location" value={location} onChange={(e) => setLocation(e.target.value)} />
                </div>
                <div className="box">
                  <button className="btn bg-blue" type="submit">Search</button>
                </div>
              </div>
            </form>
          </div>
          <div className="box3">
            <img src="/images/Group 396.png" alt="Group" />
          </div>
        </div>
      </div>

      <section id="categories">
        <h1 className="heading">Categories</h1>
        <div className="categories">
          <div className="box">
            <img src="/images/category1.svg" alt="Visually Impaired" />
            <h3 className="h-blue">Visually Impaired</h3>
            <h2 className="h-grey">2,325 Jobs available</h2>
          </div>
          <div className="box">
            <img src="/images/category2.svg" alt="Hard Of Hearing" />
            <h3 className="h-blue">Hard Of Hearing</h3>
            <h2 className="h-grey">1,430 Jobs available</h2>
          </div>
          <div className="box">
            <img src="/images/category3.svg" alt="Wheelchair Bound" />
            <h3 className="h-blue">Wheelchair Bound</h3>
            <h2 className="h-grey">3,200 Jobs available</h2>
          </div>
        </div>
        <div className="categories">
          <div className="box">
            <img src="/images/category4.svg" alt="Person with autism" />
            <h3 className="h-blue">Person with autism</h3>
            <h2 className="h-grey">2,300 Jobs available</h2>
          </div>
          <div className="box">
            <img src="/images/category5.svg" alt="Dumb and Deaf" />
            <h3 className="h-blue">Dumb and Deaf</h3>
            <h2 className="h-grey">1,900 Jobs available</h2>
          </div>
          <div className="box">
            <img src="/images/category6.svg" alt="Disabled Person" />
            <h3 className="h-blue">Disabled Person</h3>
            <h2 className="h-grey">1,974 Jobs available</h2>
          </div>
        </div>
      </section>

      <section id="job-fields" className="bg-lightblue">
        <h1 className="heading">Various Job Fields</h1>
        <div className="job-fields-grid">
          <div className="field-item">
            <img src="/images/field1.svg" alt="Marketing & Communication" />
            <p>Marketing & Communication</p>
          </div>
          <div className="field-item">
            <i className="far fa-edit"></i>
            <p>Design & Development</p>
          </div>
          <div className="field-item">
            <img src="/images/field3.png" alt="Government Jobs" />
            <p>Government Jobs</p>
          </div>
          <div className="field-item">
            <i className="far fa-calendar-alt"></i>
            <p>Project Management</p>
          </div>
          <div className="field-item">
            <img src="/images/field4.png" alt="Business & Consulting" />
            <p>Business & Consulting</p>
          </div>
          <div className="field-item">
            <i className="fas fa-book"></i>
            <p>Finance Management</p>
          </div>
        </div>
      </section>

      <section id="featured-jobs">
        <h1 className="heading">Featured Jobs</h1>
        <div className="featured-jobs">
          <div className="job-card">
            <div className="job-image">
              <img src="/images/company1.png" alt="Swiggy" />
            </div>
            <div className="job-content">
              <div className="job-header">
                <h3>Swiggy</h3>
                <h2>Product Management Intern</h2>
              </div>
              <div className="job-details">
                <div className="detail-item">
                  <i className="fas fa-wheelchair"></i>
                  <span>Hard of Hearing</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Mumbai</span>
                </div>
              </div>
              <div className="job-tags">
                <span className="tag">Mid-level</span>
                <span className="tag">Full-time</span>
              </div>
              <Link to="/swiggy-job" className="job-link">
                <button className="btn bg-blue">View details</button>
              </Link>
            </div>
          </div>

          <div className="job-card">
            <div className="job-image">
              <img src="/images/company2.png" alt="Google" />
            </div>
            <div className="job-content">
              <div className="job-header">
                <h3>Google</h3>
                <h2>Google Product Designer</h2>
              </div>
              <div className="job-details">
                <div className="detail-item">
                  <i className="fas fa-wheelchair"></i>
                  <span>Visually Impaired</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Delhi/NCR</span>
                </div>
              </div>
              <div className="job-tags">
                <span className="tag">Mid-level</span>
                <span className="tag">Full-time</span>
              </div>
              <Link to="/google-job" className="job-link">
                <button className="btn bg-blue">View details</button>
              </Link>
            </div>
          </div>

          <div className="job-card">
            <div className="job-image">
              <img src="/images/company3.png" alt="Figma" />
            </div>
            <div className="job-content">
              <div className="job-header">
                <h3>Figma</h3>
                <h2>Assistant Associate Manager</h2>
              </div>
              <div className="job-details">
                <div className="detail-item">
                  <i className="fas fa-wheelchair"></i>
                  <span>Person With Autism</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Pune</span>
                </div>
              </div>
              <div className="job-tags">
                <span className="tag">Mid-level</span>
                <span className="tag">Full-time</span>
              </div>
              <Link to="/figma-job" className="job-link">
                <button className="btn bg-blue">View details</button>
              </Link>
            </div>
          </div>

          <div className="job-card">
            <div className="job-image">
              <img src="/images/company4.png" alt="Microsoft" />
            </div>
            <div className="job-content">
              <div className="job-header">
                <h3>Microsoft</h3>
                <h2>Software Development Intern</h2>
              </div>
              <div className="job-details">
                <div className="detail-item">
                  <i className="fas fa-wheelchair"></i>
                  <span>Visually Impaired</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Bangalore</span>
                </div>
              </div>
              <div className="job-tags">
                <span className="tag">Mid-level</span>
                <span className="tag">Full-time</span>
              </div>
              <Link to="/microsoft-job" className="job-link">
                <button className="btn bg-blue">View details</button>
              </Link>
            </div>
          </div>

          <div className="job-card">
            <div className="job-image">
              <img src="/images/company5.png" alt="Uber" />
            </div>
            <div className="job-content">
              <div className="job-header">
                <h3>Uber</h3>
                <h2>Operations And Logistics Intern</h2>
              </div>
              <div className="job-details">
                <div className="detail-item">
                  <i className="fas fa-wheelchair"></i>
                  <span>Visually Impaired</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Gurugram</span>
                </div>
              </div>
              <div className="job-tags">
                <span className="tag">Mid-level</span>
                <span className="tag">Full-time</span>
              </div>
              <Link to="/uber-job" className="job-link">
                <button className="btn bg-blue">View details</button>
              </Link>
            </div>
          </div>

          <div className="job-card">
            <div className="job-image">
              <img src="/images/company6.png" alt="Flipkart" />
            </div>
            <div className="job-content">
              <div className="job-header">
                <h3>Flipkart</h3>
                <h2>Junior Software Developer</h2>
              </div>
              <div className="job-details">
                <div className="detail-item">
                  <i className="fas fa-wheelchair"></i>
                  <span>Dumb And Deaf</span>
                </div>
                <div className="detail-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Delhi/NCR</span>
                </div>
              </div>
              <div className="job-tags">
                <span className="tag">Mid-level</span>
                <span className="tag">Full-time</span>
              </div>
              <Link to="/flipkart-job" className="job-link">
                <button className="btn bg-blue">View details</button>
              </Link>
            </div>
          </div>
        </div>
        <div className="view">
          <Link to="/job"><button className="btn bg-white">View All</button></Link>
        </div>
      </section>

      <section id="end">
        <div className="box">
          <div className="box1">
            <img src="/images/endimg.jpeg" alt="Inspirational background" />
          </div>
          <div className="box2">
            <h1 className="headingend">I don't need <span className="line">easy</span><br />I just need <span className="h-blue headingend">possible.</span></h1>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;