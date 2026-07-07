import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>
      {/* Contact Details & Info */}
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h1>Contact Us</h1>
        <p>Get in touch with the SBIT administration, admissions, or academic controller offices.</p>
        
        <div style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '16px' }}>
          <h3>Academic Section Office</h3>
          <p style={{ margin: 0 }}>📞 +91 8125190551</p>
          <p style={{ margin: 0 }}>✉ sbit.academic@.ac.in</p>
          <p style={{ margin: 0 }}>🕒 Mon-Sat: 10:00 AM - 05:00 PM</p>
        </div>

        <div style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '16px' }}>
          <h3>Controller of Examinations</h3>
          <p style={{ margin: 0 }}>📞 +91 9989435112</p>
          <p style={{ margin: 0 }}>✉ sbit.exam@.ac.in</p>
        </div>

        <div>
          <h3>Campus Address</h3>
          <p style={{ margin: 0 }}>Pakabanda, Khammam, Telangana - 507001, India.</p>
        </div>
      </div>

      {/* Query Form */}
      <div className="glass-card">
        <h2>Submit a Query</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Subject</label>
            <input
              type="text"
              className="form-input"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea
              className="form-input"
              rows="4"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Submit Query
          </button>
        </form>
      </div>
    </div>
  );
}
