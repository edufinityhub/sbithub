import React from 'react';

const EXAM_SCHEDULE = [
  { date: "2026-07-20", time: "10:00 AM - 01:00 PM", code: "CS301PC", subject: "Discrete Mathematics", type: "Regular Semester Exams" },
  { date: "2026-07-22", time: "10:00 AM - 01:00 PM", code: "CS302PC", subject: "Data Structures", type: "Regular Semester Exams" },
  { date: "2026-07-24", time: "10:00 AM - 01:00 PM", code: "CS303PC", subject: "Computer Organization and Architecture", type: "Regular Semester Exams" },
  { date: "2026-07-27", time: "10:00 AM - 01:00 PM", code: "CS304PC", subject: "Python Programming", type: "Regular Semester Exams" },
  { date: "2026-07-29", time: "10:00 AM - 01:00 PM", code: "HS301MC", subject: "Gender Sensitization Lab / Theory", type: "Regular Semester Exams" }
];

export default function ExamSchedule() {
  return (
    <div className="glass-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1>Semester Examination Schedule</h1>
          <p style={{ margin: 0 }}>Official timetables for Semester End Examinations (R22 Regulation).</p>
        </div>
        <div style={{ padding: '8px 16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger-color)', borderRadius: '8px', color: 'var(--danger-color)', fontWeight: 'bold' }}>
          Upcoming Exams
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--surface-border)', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Date</th>
              <th style={{ padding: '12px' }}>Time</th>
              <th style={{ padding: '12px' }}>Subject Code</th>
              <th style={{ padding: '12px' }}>Subject Title</th>
              <th style={{ padding: '12px' }}>Type</th>
            </tr>
          </thead>
          <tbody>
            {EXAM_SCHEDULE.map((exam, idx) => (
              <tr 
                key={idx} 
                style={{ 
                  borderBottom: '1px solid var(--surface-border)',
                  background: idx % 2 === 0 ? 'rgba(0,0,0,0.02)' : 'transparent'
                }}
              >
                <td style={{ padding: '16px 12px', fontWeight: '600' }}>{exam.date}</td>
                <td style={{ padding: '16px 12px' }}>{exam.time}</td>
                <td style={{ padding: '16px 12px', fontWeight: 'bold', color: 'var(--accent-color)' }}>{exam.code}</td>
                <td style={{ padding: '16px 12px', fontWeight: '500' }}>{exam.subject}</td>
                <td style={{ padding: '16px 12px' }}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    background: 'var(--surface-border)',
                    fontWeight: '500'
                  }}>
                    {exam.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div style={{ marginTop: '24px', padding: '12px', background: 'var(--bg-color)', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        <strong>Note:</strong> Students must carry their original Hall Ticket and College ID Card. Electronic gadgets are strictly prohibited in the exam hall.
      </div>
    </div>
  );
}
