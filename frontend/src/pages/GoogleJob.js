// src/pages/GoogleJob.js
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/index.css';
import '../styles/stylet.css';

function GoogleJob() {
  return (
    <>
      <Navbar />
      <div className="company_main_content container-xxl">
        <section className="company_name_info">
          <img src="/images/google_icon.png" height="100px" width="100px" style={{ marginTop: '52px' }} alt="Google" />
          <div className="company_job_container">
            <h2 className="company_name">Google</h2>
            <h1 className="company_post_name">Product Designer</h1>
            <div className="company_job_tags_container">
              <button className="company_job_tags one">Mid-level</button>
              <button className="company_job_tags two">Full-Time</button>
              <button className="company_job_tags three">Remote (India)</button>
              <button className="company_job_tags four">Product-Development</button>
              <button className="company_job_tags five">1-10 Employee</button>
            </div>
            <div className="company_salary">
              <span className="company_expected_salary">Expected Salary:</span>
              <span className="company_salary_amount">₹ 30,000</span>
            </div>
          </div>
          <a href="#"><button className="company_apply_btn" onClick={() => window.location.href='https://careers.google.com/jobs/results'}>Apply Now</button></a>
        </section>
        <section className="company_about_info">
          <h3 className="company_about_info_one_heading">About the Company</h3>
          <p className="company_about_info_one_des">
            Working on a really interesting problem at the intersection of
            healthcare & fintech impacting millions of indians every year.Working
            on a really interesting problem at the intersection of healthcare &
            fintech impacting millions of indians every year
          </p>

          <h3 className="company_about_info_one_heading">Responsibilities</h3>
          <p className="company_about_info_one_des">
            - Working on a really interesting problem at the intersection of
            healthcare & fintech impacting millions of indians every year<br /><br />
            - Given full freedom to build & experiment on your own
          </p>

          <h3 className="company_about_info_one_heading">
            Required Skills and Experience
          </h3>
          <p className="company_about_info_one_des">
            - 3 to 7-year workex + eng team building exp<br />
            - Critical thinker<br />
            - High agency + ownership<br />
            - Prev experience in building in healthcare/fintech is an advantage<br />
            - Given generous ESOPs
          </p>

          <a href="#"><button className="company_apply_btn" onClick={() => window.location.href='https://careers.google.com/jobs/results'}>Apply Now</button></a>
        </section>
        <section className="company_author_info">
          <h6 className="company_author_info_title">Job posted by</h6>
          <div className="company_author_about_div1">
            <img src="/images/google_author.svg" alt="Author" />
            <div>
              <h4 className="company_author_name">Pushkar Singh</h4>
              <h6 className="company_author_pos">Sr. Product Designer at Google</h6>
            </div>
            <div style={{ marginLeft: '95px' }}>
              <a href="#">
                <img src="/images/google_author_mail_logo.svg" height="64px" width="64px" alt="Mail" />
              </a>
              <a href="#">
                <img src="/images/google_author_linkedin_logo.svg" height="64px" width="64px" style={{ marginLeft: '32px' }} alt="LinkedIn" />
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default GoogleJob;