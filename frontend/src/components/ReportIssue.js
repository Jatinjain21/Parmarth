import React, { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import '../styles/accessibility.css';

const ReportIssue = () => {
  const { reportModalOpen, setReportModalOpen, addNotification, t } = useAccessibility();
  const [formData, setFormData] = useState({ name: '', issueType: 'Bug', description: '' });
  const [submitting, setSubmitting] = useState(false);

  if (!reportModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate Backend API Call
    setTimeout(() => {
      // Simulate Backend Response: Issue Resolved
      const newNotification = {
        id: Date.now(),
        title: "Issue Resolved",
        message: `Your report regarding "${formData.issueType}" has been processed and resolved. Thank you for your feedback!`,
        date: new Date().toLocaleString(),
        read: false
      };

      addNotification(newNotification);
      
      alert("Report submitted successfully! You will be notified when it is resolved.");
      setSubmitting(false);
      setReportModalOpen(false);
      setFormData({ name: '', issueType: 'Bug', description: '' });
    }, 2000);
  };

  return (
    <div className="help-guide-overlay">
      <div className="help-guide-container" style={{ height: 'auto', maxHeight: '90vh' }}>
        <div className="help-guide-header">
          <h2>Report an Issue</h2>
          <button className="close-help-btn" onClick={() => setReportModalOpen(false)} aria-label="Close Report Modal">×</button>
        </div>
        
        <div className="help-guide-content">
          <form onSubmit={handleSubmit} className="report-form">
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                required 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                placeholder="Enter your name"
              />
            </div>
            <div className="form-group">
              <label>Issue Type</label>
              <select value={formData.issueType} onChange={(e) => setFormData({...formData, issueType: e.target.value})}>
                <option value="Bug">Bug / Error</option>
                <option value="Accessibility">Accessibility Issue</option>
                <option value="Content">Content Mistake</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Describe the problem..." rows="5"></textarea>
            </div>
            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportIssue;