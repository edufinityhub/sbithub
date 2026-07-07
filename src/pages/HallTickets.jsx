import React from 'react';
import AppContext from '../context/AppContext';

export default function HallTickets() {
  const { user } = AppContext.useAppContext();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="glass-card no-print">
        <h1>Semester Hall Ticket</h1>
        <p>Generate, view, and print your official SBIT End Semester Exam Hall Ticket.</p>
        <button className="btn btn-primary" onClick={handlePrint} style={{ marginTop: '10px' }}>
          Print / Download PDF
        </button>
      </div>

      <div className="glass-card" style={{
        background: '#fff',
        color: '#000',
        border: '3px double #000',
        borderRadius: '0px',
        padding: '30px',
        maxWidth: '800px',
        margin: '0 auto',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Watermark Logo */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '320px',
          height: '320px',
          backgroundImage: 'url(/logo.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          opacity: 0.05,
          pointerEvents: 'none',
          zIndex: 0
        }} />
        {/* Header */}
        <div style={{ textAlign: 'center', borderBottom: '2px solid #000', paddingBottom: '16px', marginBottom: '20px' }}>
          <h2 style={{ margin: '0 0 4px 0', fontSize: '1.4rem', fontWeight: 'bold', color: '#000' }}>Swarna Bharathi Institute Of Science & Technology</h2>
          <h3 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 'bold' }}>HALL TICKET</h3>
          <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '600' }}>B.Tech III Year I Semester Regular End Examinations, Nov-2026</p>
        </div>

        {/* Student details table */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginBottom: '24px' }}>
          <div style={{ flex: 1 }}>
            <table style={{ width: '100%', fontSize: '0.9rem', borderCollapse: 'collapse' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '6px 0', fontWeight: 'bold', width: '140px' }}>HT No:</td>
                  <td style={{ padding: '6px 0' }}>{user.studentId}</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 0', fontWeight: 'bold' }}>Name of Student:</td>
                  <td style={{ padding: '6px 0' }}>{user.name}</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 0', fontWeight: 'bold' }}>Course / Branch:</td>
                  <td style={{ padding: '6px 0' }}>{user.course} / {user.branch}</td>
                </tr>
                <tr>
                  <td style={{ padding: '6px 0', fontWeight: 'bold' }}>College Code:</td>
                  <td style={{ padding: '6px 0' }}>Swarna Bharathi Institute Of Science & Technology (Autonomous)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ textAlign: 'center' }}>
            <img 
              src={user.photo || "https://ui-avatars.com/api/?name=" + user.name + "&background=random"} 
              alt="Student" 
              style={{ width: '110px', height: '110px', objectFit: 'cover', border: '1px solid #000', padding: '2px' }}
            />
            <div style={{ border: '1px solid #000', fontSize: '0.8rem', padding: '4px', marginTop: '8px', width: '110px' }}>
              Student Signature
            </div>
          </div>
        </div>

        {/* Subjects list */}
        <div>
          <h4 style={{ borderBottom: '1px solid #000', paddingBottom: '4px', marginBottom: '10px', fontWeight: 'bold' }}>REGISTERED SUBJECTS</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #000', textAlign: 'left' }}>
                <th style={{ padding: '8px', border: '1px solid #000' }}>S.No</th>
                <th style={{ padding: '8px', border: '1px solid #000' }}>Subject Code</th>
                <th style={{ padding: '8px', border: '1px solid #000' }}>Subject Name</th>
                <th style={{ padding: '8px', border: '1px solid #000' }}>Invigilator Signature</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '8px', border: '1px solid #000' }}>1</td>
                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: 'bold' }}>CS301PC</td>
                <td style={{ padding: '8px', border: '1px solid #000' }}>Discrete Mathematics</td>
                <td style={{ padding: '8px', border: '1px solid #000' }}></td>
              </tr>
              <tr>
                <td style={{ padding: '8px', border: '1px solid #000' }}>2</td>
                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: 'bold' }}>CS302PC</td>
                <td style={{ padding: '8px', border: '1px solid #000' }}>Data Structures</td>
                <td style={{ padding: '8px', border: '1px solid #000' }}></td>
              </tr>
              <tr>
                <td style={{ padding: '8px', border: '1px solid #000' }}>3</td>
                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: 'bold' }}>CS303PC</td>
                <td style={{ padding: '8px', border: '1px solid #000' }}>Computer Organization and Architecture</td>
                <td style={{ padding: '8px', border: '1px solid #000' }}></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Controller Signature */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '48px', alignItems: 'flex-end', fontSize: '0.85rem' }}>
          <div>
            <p style={{ margin: 0, fontWeight: 'bold' }}>Principal Signature</p>
            <p style={{ margin: 0, color: '#666' }}>(With Seal)</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Controller of Examinations</div>
            <div style={{ borderTop: '1px dashed #000', display: 'inline-block', width: '180px', marginTop: '4px' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
