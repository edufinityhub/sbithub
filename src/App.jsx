import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  BookOpen, FileText, Calendar, 
  Award, Bell, MessageSquare, 
  Settings, User, Map, Phone, DollarSign,
  Battery, BatteryCharging, Clock
} from 'lucide-react';
import './index.css';

const GithubIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

import Dashboard from './pages/Dashboard';
import Syllabus from './pages/Syllabus';
import Assignments from './pages/Assignments';
import HallTickets from './pages/HallTickets';
import ExamSchedule from './pages/ExamSchedule';
import Results from './pages/Results';
import Fees from './pages/Fees';
import NoticeBoard from './pages/NoticeBoard';
import Achievements from './pages/Achievements';
import Chatbot from './pages/Chatbot';
import Contact from './pages/Contact';
import Campus from './pages/Campus';
import Profile from './pages/Profile';
import SettingsPage from './pages/SettingsPage';

function App() {
  const [time, setTime] = useState(new Date());
  const [battery, setBattery] = useState({ level: 100, charging: false, supported: true });

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Battery API
  useEffect(() => {
    if ('getBattery' in navigator) {
      navigator.getBattery().then((batt) => {
        const updateBattery = () => {
          setBattery({
            level: Math.round(batt.level * 100),
            charging: batt.charging,
            supported: true
          });
        };
        updateBattery();
        batt.addEventListener('levelchange', updateBattery);
        batt.addEventListener('chargingchange', updateBattery);
      });
    } else {
      setBattery(prev => ({ ...prev, supported: false }));
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Sidebar */}
        <nav className="sidebar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 12px', borderBottom: '1px solid var(--surface-border)' }}>
            <img src="/logo.png" alt="SBIT Logo" style={{ width: '42px', height: '42px', objectFit: 'contain' }} />
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-primary)', lineHeight: 1.1 }}>SBIT</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Autonomous</div>
            </div>
          </div>
          <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} end><BookOpen size={20}/> Dashboard</NavLink>
          <NavLink to="/syllabus" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><BookOpen size={20}/> Syllabus</NavLink>
          <NavLink to="/assignments" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><FileText size={20}/> Assignments</NavLink>
          <NavLink to="/hall-tickets" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><FileText size={20}/> Hall Tickets</NavLink>
          <NavLink to="/exam-schedule" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Calendar size={20}/> Exam Schedule</NavLink>
          <NavLink to="/results" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Award size={20}/> Results</NavLink>
          <NavLink to="/fees" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><DollarSign size={20}/> Fees</NavLink>
          <NavLink to="/notice-board" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Bell size={20}/> Notice Board</NavLink>
          <NavLink to="/achievements" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Award size={20}/> Achievements</NavLink>
          <NavLink to="/chatbot" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><MessageSquare size={20}/> Chatbot</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Phone size={20}/> Contact Us</NavLink>
          <NavLink to="/campus" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Map size={20}/> Campus</NavLink>
          <NavLink to="/profile" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><User size={20}/> Profile</NavLink>
          <NavLink to="/settings" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}><Settings size={20}/> Settings</NavLink>
          <a href="https://github.com/edufinityhub/sbithub" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ borderTop: '1px solid var(--surface-border)', marginTop: '8px', paddingTop: '12px', color: 'var(--accent-color)' }}>
            <GithubIcon /> GitHub Project
          </a>
        </nav>

        {/* Main Content Area */}
        <main className="main-content">
          {/* Topbar with Real-time info */}
          <header className="topbar">
            <div className="status-badge">
              <Clock size={16} />
              {time.toLocaleTimeString()} | {time.toLocaleDateString()}
            </div>
            {battery.supported && (
              <div className="status-badge">
                {battery.charging ? <BatteryCharging size={16} color="var(--success-color)"/> : <Battery size={16} />}
                {battery.level}%
              </div>
            )}
          </header>

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/syllabus" element={<Syllabus />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/hall-tickets" element={<HallTickets />} />
            <Route path="/exam-schedule" element={<ExamSchedule />} />
            <Route path="/results" element={<Results />} />
            <Route path="/fees" element={<Fees />} />
            <Route path="/notice-board" element={<NoticeBoard />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/campus" element={<Campus />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
