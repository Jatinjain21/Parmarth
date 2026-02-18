import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/index.css';

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load job details');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) return (
    <>
      <Navbar />
      <div className="container mt-5" style={{ minHeight: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <h2>Loading...</h2>
      </div>
      <Footer />
    </>
  );

  if (error) return (
    <>
      <Navbar />
      <div className="container mt-5" style={{ minHeight: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <h2>{error}</h2>
      </div>
      <Footer />
    </>
  );

  if (!job) return (
    <>
      <Navbar />
      <div className="container mt-5" style={{ minHeight: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <h2>Job not found</h2>
      </div>
      <Footer />
    </>
  );

  return (
    <>
      <Navbar />
      <div className="company_main_content container-xxl">
        <section className="company_name_info">
          {job.companyLogo ? (
             <img src={job.companyLogo} height="100px" width="100px" style={{ marginTop: '52px', objectFit: 'contain', borderRadius: '10px' }} alt={job.companyName} />
          ) : (
             <div style={{height: '100px', width: '100px', marginTop: '52px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px'}}>No Logo</div>
          )}
          <div className="company_job_container">
            <h2 className="company_name">{job.companyName}</h2>
            <h1 className="company_post_name">{job.jobTitle}</h1>
            <div className="company_job_tags_container">
              {job.jobType && <button className="company_job_tags one">{job.jobType}</button>}
              {job.jobCategory && <button className="company_job_tags two">{job.jobCategory}</button>}
              {job.jobLocation && <button className="company_job_tags three">{job.jobLocation}</button>}
              {job.disability && <button className="company_job_tags four">{job.disability}</button>}
              {job.companySize && <button className="company_job_tags five">{job.companySize}</button>}
            </div>
            <div className="company_salary">
              <span className="company_expected_salary">Expected Salary:</span>
              <span className="company_salary_amount"> {job.jobSalary}</span>
            </div>
          </div>
          {job.application_url && (
            <a href={job.application_url} target="_blank" rel="noopener noreferrer">
              <button className="company_apply_btn">Apply Now</button>
            </a>
          )}
        </section>
        <section className="company_about_info">
          {job.bio && (
            <>
              <h3 className="company_about_info_one_heading">About the Company</h3>
              <p className="company_about_info_one_des">{job.bio}</p>
            </>
          )}

          {job.responsibilities && (
            <>
              <h3 className="company_about_info_one_heading">Responsibilities</h3>
              <p className="company_about_info_one_des" style={{ whiteSpace: 'pre-line' }}>{job.responsibilities}</p>
            </>
          )}

          {job.skill && (
            <>
              <h3 className="company_about_info_one_heading">Required Skills and Experience</h3>
              <p className="company_about_info_one_des" style={{ whiteSpace: 'pre-line' }}>{job.skill}</p>
            </>
          )}
          
          {job.perks && (
            <>
              <h3 className="company_about_info_one_heading">Perks and Benefits</h3>
              <p className="company_about_info_one_des" style={{ whiteSpace: 'pre-line' }}>{job.perks}</p>
            </>
          )}

          {job.hiring && (
            <>
              <h3 className="company_about_info_one_heading">Hiring Process</h3>
              <p className="company_about_info_one_des" style={{ whiteSpace: 'pre-line' }}>{job.hiring}</p>
            </>
          )}
        </section>
      </div>
      <Footer />
    </>
  );
}

export default JobDetails;