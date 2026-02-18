import React, { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import '../styles/accessibility.css';

const HelpGuide = () => {
  const { helpGuideOpen, setHelpGuideOpen } = useAccessibility();
  const [videoState, setVideoState] = useState({ isOpen: false, src: '', caption: '' });

  if (!helpGuideOpen) return null;

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utter);
    } else {
      alert('Text-to-Speech not supported in this browser.');
    }
  };

  const openSignVideo = (key) => {
    const signVideos = {
      register: { src: "videos/register-sign.mp4", caption: "Sign Language: How to Register" },
      search: { src: "videos/search-sign.mp4", caption: "Sign Language: How to Search for Jobs" },
      apply: { src: "videos/apply-sign.mp4", caption: "Sign Language: How to Apply for a Job" },
      accessibility: { src: "videos/accessibility-sign.mp4", caption: "Sign Language: Accessibility Features" },
      feedback: { src: "videos/feedback-sign.mp4", caption: "Sign Language: How to Give Feedback" }
    };
    
    if (signVideos[key]) {
      setVideoState({ isOpen: true, src: signVideos[key].src, caption: signVideos[key].caption });
    }
  };

  const closeVideo = () => {
    setVideoState({ ...videoState, isOpen: false });
  };

  return (
    <div className="help-guide-overlay">
      <div className="help-guide-container">
        <div className="help-guide-header">
          <h2>Help & Guide</h2>
          <button className="close-help-btn" onClick={() => setHelpGuideOpen(false)} aria-label="Close Help">×</button>
        </div>
        
        <div className="help-guide-content">
          <section className="help-section">
            <h3>1. How to Register</h3>
            <ol className="step-list">
              <li>Click the <b>Sign Up</b> button in the top navigation bar.</li>
              <li>Fill in your details (name, email, password, etc.).</li>
              <li>Click <b>Register</b> to create your account.</li>
              <li>Check your email for a confirmation link and click it to activate your account.</li>
            </ol>
            <div className="help-actions">
              <button className="tts-btn" onClick={() => speakText('To register, click the Sign Up button in the top navigation bar. Fill in your details, then click Register. Check your email for a confirmation link and click it to activate your account.')}>🔊 Listen</button>
              <button className="sign-btn" onClick={() => openSignVideo('register')}>🤟 Sign Language</button>
            </div>
          </section>

          <section className="help-section">
            <h3>2. How to Search for Jobs</h3>
            <ol className="step-list">
              <li>Go to the <b>Find Jobs</b> page from the navigation bar.</li>
              <li>Enter keywords or select filters (location, category, etc.).</li>
              <li>Click the <b>Search</b> button to view job listings.</li>
              <li>Click <b>View details</b> on any job card to see more information.</li>
            </ol>
            <div className="help-actions">
              <button className="tts-btn" onClick={() => speakText('To search for jobs, go to the Find Jobs page, enter keywords or select filters, and click Search. Click View details on any job card to see more information.')}>🔊 Listen</button>
              <button className="sign-btn" onClick={() => openSignVideo('search')}>🤟 Sign Language</button>
            </div>
          </section>

          <section className="help-section">
            <h3>3. How to Apply for a Job</h3>
            <ol className="step-list">
              <li>On the job details page, review the job requirements.</li>
              <li>Click the <b>Apply</b> button.</li>
              <li>Fill in your application details and upload your resume if required.</li>
              <li>Click <b>Submit</b> to send your application.</li>
            </ol>
            <div className="help-actions">
              <button className="tts-btn" onClick={() => speakText('To apply for a job, open the job details page, click Apply, fill in your details, and click Submit.')}>🔊 Listen</button>
              <button className="sign-btn" onClick={() => openSignVideo('apply')}>🤟 Sign Language</button>
            </div>
          </section>

          <section className="help-section">
            <h3>4. How to Use Accessibility Features</h3>
            <ol className="step-list">
              <li>Use the <b>A+</b> and <b>A-</b> buttons to increase or decrease font size.</li>
              <li>Click <b>Toggle Contrast</b> for high-contrast mode.</li>
              <li>Use <b>Tab</b> and <b>Enter</b> keys for keyboard navigation.</li>
            </ol>
            <div className="help-actions">
              <button className="tts-btn" onClick={() => speakText('Use the A plus and A minus buttons to change font size. Click Toggle Contrast for high-contrast mode. Use Tab and Enter keys for keyboard navigation.')}>🔊 Listen</button>
              <button className="sign-btn" onClick={() => openSignVideo('accessibility')}>🤟 Sign Language</button>
            </div>
          </section>

          <section className="help-section">
            <h3>Frequently Asked Questions (FAQ)</h3>
            <ul>
              <li><b>Q:</b> How do I reset my password?<br/><b>A:</b> Click "Forgot Password" on the login page.</li>
              <li><b>Q:</b> How do I update my profile?<br/><b>A:</b> Go to "My Profile" and click "Edit Profile".</li>
            </ul>
          </section>
        </div>

        {videoState.isOpen && (
          <div className="sign-video-modal active">
            <div className="sign-video-content">
              <button className="close-modal" onClick={closeVideo}>&times;</button>
              <video controls autoPlay src={videoState.src}>Your browser does not support video.</video>
              <div className="video-caption">{videoState.caption}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HelpGuide;