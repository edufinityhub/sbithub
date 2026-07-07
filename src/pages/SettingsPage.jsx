import { useState } from 'react';
import AppContext from '../context/AppContext';

export default function SettingsPage() {
  const { user, setUser, theme, setTheme } = AppContext.useAppContext();
  
  const [formData, setFormData] = useState({
    bio: user.bio,
    language: user.language || 'English',
    location: user.location || 'India'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser({ ...user, ...formData });
    alert('Settings Saved Successfully!');
  };

  const handleLogout = () => {
    alert('Logged out!');
    // In a real app, clear tokens and redirect to login
  };

  return (
    <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1>Settings</h1>
      
      <div className="form-group">
        <label className="form-label">Theme</label>
        <select 
          className="form-input" 
          value={theme} 
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="system">System (Auto)</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Language</label>
        <select 
          className="form-input" 
          name="language"
          value={formData.language} 
          onChange={handleChange}
        >
          <option value="English">English</option>
          <option value="Telugu">Telugu</option>
          <option value="Hindi">Hindi</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Location</label>
        <input 
          type="text" 
          className="form-input" 
          name="location"
          value={formData.location} 
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Edit Bio</label>
        <textarea 
          className="form-input" 
          name="bio"
          value={formData.bio} 
          onChange={handleChange}
          rows="4"
        />
      </div>

      <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
        <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
        <button className="btn" style={{ background: 'var(--danger-color)', color: 'white' }} onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
