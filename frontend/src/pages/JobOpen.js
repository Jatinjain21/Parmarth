import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/stylet.css';

function JobOpen() {
  const [form, setForm] = useState({
    jobTitle: '',
    jobCategory: '',
    jobType: '',
    experience: '',
    jobLocation: '',
    jobSalary: '',
    companyName: '',
    companyWebsite: '',
    bio: '',
    companyLogo: '',
    responsibilities: '',
    skill: '',
    jobRole: '',
    ideal: '',
    perks: '',
    hiring: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      setMessage('Please login to post a job');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/job-open', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Job posted successfully!');
      setTimeout(() => navigate('/job'), 2000);
    } catch (err) {
      setMessage('Failed to post job: ' + (err.response?.data?.message || err.message));
    }
  };
  return (
    <>
      <Navbar />
      <p className="about_us_heading">Post Your <br /><span> Job Opening</span></p>
      <form onSubmit={handleSubmit}>
        <div className="company_main_content container-xxl job_open_main_container">
          {/* Job Information Section */}
          <section className="job_open_job_info">
            <h1 className="job_open_section_title">Job Information</h1>
            <div className="job_open_section_main_table">
              {/* Job Title */}
              <div className="job_open_content_type_one">
                <h2>Job Title</h2>
                <input type="text" placeholder="Job title" className="job_open_content" name="jobTitle" value={form.jobTitle} onChange={handleChange} required />
              </div>
              {/* Job Category */}
              <div className="job_open_content_type_two">
                <h2>Job Category</h2>
                <select name="jobCategory" value={form.jobCategory} onChange={handleChange} required>
                  <option value="">Select Category</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                </select>
              </div>
              {/* Job Type */}
              <div className="job_open_content_type_two">
                <h2>Job Type</h2>
                <select name="jobType" value={form.jobType} onChange={handleChange} required>
                  <option value="">Select Type</option>
                  <option>Mid-level</option>
                  <option>Entry-level</option>
                </select>
              </div>
              {/* Experience */}
              <div className="job_open_content_type_two">
                <h2>Seniority/Experience Level</h2>
                <select name="experience" value={form.experience} onChange={handleChange} required>
                  <option value="">Select Experience</option>
                  <option>0-1 years</option>
                  <option>1-3 years</option>
                  <option>3-7 years</option>
                  <option>7+ years</option>
                </select>
              </div>
              {/* Job Location */}
              <div className="job_open_content_type_two">
                <h2>Job Location</h2>
                <input placeholder="Your Location" type="text" name="jobLocation" value={form.jobLocation} onChange={handleChange} required />
              </div>
              {/* Job Salary */}
              <div className="job_open_content_type_two">
                <h2>Job Salary</h2>
                <input placeholder="Job salary" type="text" name="jobSalary" value={form.jobSalary} onChange={handleChange} />
              </div>
              {/* Disability */}
              <div className="job_open_content_type_two">
                <h2>Disability</h2>
                <select name="disability" placeholder="Visually impaired">
                  <option>Visually impaired</option>
                  <option>Hard of Hearing</option>
                  <option>Wheelchair bound</option>
                  <option>Dumb and Deaf</option>
                </select>
              </div>
              {/* Application Submission URL */}
              <div className="job_open_content_type_one">
                <h2>Application Submission URL</h2>
                <input type="text" placeholder="URL" className="job_open_content" name="application_url" />
              </div>
            </div>
          </section>
          {/* Company Information Section */}
          <section className="job_open_company_info">
            <h1 className="job_open_section_title">Company Information</h1>
            <div className="job_open_section_main_table">
              <div className="job_open_content_type_two">
                <h2>Company Name</h2>
                <input placeholder="Company name" type="text" name="companyName" value={form.companyName} onChange={handleChange} required />
              </div>
              <div className="job_open_content_type_two">
                <h2>Website URL</h2>
                <input placeholder="Website" type="text" name="companyWebsite" value={form.companyWebsite} onChange={handleChange} />
              </div>
              <div className="job_open_content_type_two">
                <h2>Company Size</h2>
                <select name="companySize" placeholder="">
                  <option>1-100</option>
                  <option>100-500</option>
                  <option>500+</option>
                </select>
              </div>
              <div className="job_open_content_type_two">
                <h2>Company Email</h2>
                <input placeholder="Your email" type="text" name="companyEmail" />
              </div>
              <div className="job_open_content_type_one">
                <h2>Company Bio</h2>
                <textarea placeholder="Company bio" style={{ height: 200 }} name="bio" value={form.bio} onChange={handleChange}></textarea>
              </div>
              <div className="job_open_content_type_two">
                <h2>Company Logo URL</h2>
                <input placeholder="Logo URL" type="text" name="companyLogo" value={form.companyLogo} onChange={handleChange} />
              </div>
            </div>
          </section>
          {/* Job Description Section */}
          <section className="job_open_job_des">
            <h1 className="job_open_section_title">Job Description</h1>
            <div className="job_open_content_type_one">
              <h2>Responsibilities</h2>
              <textarea placeholder="Responsibilities" name="responsibilities" value={form.responsibilities} onChange={handleChange}></textarea>
            </div>
            <div className="job_open_content_type_one">
              <h2>Required Skills and Experience</h2>
              <textarea placeholder="Skills required" name="skill" value={form.skill} onChange={handleChange}></textarea>
            </div>
            <div className="job_open_content_type_one">
              <h2>About Job Role</h2>
              <textarea placeholder="Job role" name="jobRole" value={form.jobRole} onChange={handleChange}></textarea>
            </div>
            <div className="job_open_content_type_one">
              <h2>Ideal Candidate</h2>
              <textarea placeholder="Ideal candidate" name="ideal" value={form.ideal} onChange={handleChange}></textarea>
            </div>
            <div className="job_open_content_type_one">
              <h2>Perks and Benifits</h2>
              <textarea placeholder="Benefits" name="perks" value={form.perks} onChange={handleChange}></textarea>
            </div>
            <div className="job_open_content_type_one">
              <h2>Hiring Process/Stages</h2>
              <textarea placeholder="Hiring process" name="hiring" value={form.hiring} onChange={handleChange}></textarea>
            </div>
            <div className="job_open_content_type_button">
              <button className="job_open_content_submit_btn" type="submit">
                Submit
              </button>
            </div>
          </section>
        </div>
      </form>
      {message && <p>{message}</p>}
      <Footer />
    </>
  );
}

export default JobOpen;