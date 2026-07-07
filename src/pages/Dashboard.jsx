import React from 'react';
import { Link } from 'react-router-dom';
import AppContext from '../context/AppContext';
import { BookOpen, Calendar, Award, DollarSign, FileText, Bell } from 'lucide-react';

export default function Dashboard() {
  const { user, fees } = AppContext.useAppContext();
  const totalDue = Object.values(fees).reduce((sum, item) => sum + item.due, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Welcome Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, var(--accent-color), var(--accent-hover))',
        color: 'White',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '30px'
      }}>
        <div>
          <h1 style={{ color: 'White', margin: '0 0 8px 0' }}>Welcome Back, {user.name}!</h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '1.1rem' }}>
            Roll No: {user.studentId} | {user.course}
          </p>
        </div>
        <img
          src={user.photo || "https://ui-avatars.com/api/?name=" + user.name + "&background=random"}
          alt="Student Avatar"
          style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid White', objectFit: 'cover' }}
        />
      </div>

      {/* Analytics Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <Link to="/results" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(11, 228, 152, 0.15)', borderRadius: '12px', color: 'var(--success-color)' }}>
              <Award size={28} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Current SGPA</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>9.80</div>
            </div>
          </div>
        </Link>

        <Link to="/fees" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.15)', borderRadius: '12px', color: 'var(--danger-color)' }}>
              <DollarSign size={28} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Outstanding Fees</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹{totalDue.toLocaleString()}</div>
            </div>
          </div>
        </Link>

        <Link to="/assignments" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(245, 158, 11, 0.15)', borderRadius: '12px', color: '#f59e0b' }}>
              <FileText size={28} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Pending Tasks</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>3 Worksheets</div>
            </div>
          </div>
        </Link>

        <Link to="/exam-schedule" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: 'rgba(59, 130, 246, 0.15)', borderRadius: '12px', color: 'var(--accent-color)' }}>
              <Calendar size={28} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Next Exam</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>20th July</div>
            </div>
          </div>
        </Link>
      </div>

      {/* Main dashboard body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px', alignItems: 'start' }}>
        {/* Notices Preview */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2>Recent Notices</h2>
            <Link to="/notice-board" style={{ fontSize: '0.9rem', color: 'var(--accent-color)', fontWeight: 'bold', textDecoration: 'none' }}>View All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ padding: '12px', background: 'var(--bg-color)', borderRadius: '8px', borderLeft: '4px solid var(--danger-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>EXAMS</span>
                <span>2026-06-28</span>
              </div>
              <h4 style={{ margin: '4px 0', fontSize: '0.95rem' }}>End Semester Exams Hall Ticket Download</h4>
            </div>
            <div style={{ padding: '12px', background: 'var(--bg-color)', borderRadius: '8px', borderLeft: '4px solid var(--accent-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>PLACEMENTS</span>
                <span>2026-06-25</span>
              </div>
              <h4 style={{ margin: '4px 0', fontSize: '0.95rem' }}>Campus Recruitment Drive - TCS & Infosys</h4>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="glass-card">
          <h2>Quick Actions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px' }}>
            <Link to="/syllabus" style={{ padding: '16px', background: 'var(--bg-color)', borderRadius: '12px', textAlign: 'center', textDecoration: 'none', color: 'inherit', border: '1px solid var(--surface-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={24} color="var(--accent-color)" />
              <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Syllabus</span>
            </Link>
            <Link to="/chatbot" style={{ padding: '16px', background: 'var(--bg-color)', borderRadius: '12px', textAlign: 'center', textDecoration: 'none', color: 'inherit', border: '1px solid var(--surface-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <Bell size={24} color="var(--accent-color)" />
              <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>AI Help</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
