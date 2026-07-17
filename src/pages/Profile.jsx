import '../index.css';
import AppContext from '../context/AppContext';

export default function Profile() {
  const { user } = AppContext.useAppContext();

  return (
    <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1>Student Profile</h1>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ position: 'relative' }}>
          <img 
            src={user.photo || "https://ui-avatars.com/api/?name=" + user.name + "&background=random"} 
            alt="Profile" 
            style={{ width: '150px', height: '150px', borderRadius: '16px', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            bottom: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--accent-color)',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '0.875rem',
            fontWeight: 'bold',
            whiteSpace: 'nowrap',
            boxShadow: 'var(--glass-shadow)'
          }}>
            ID: {user.studentId}
          </div>
        </div>
        
        <div style={{ flex: 1 }}>
          <h2>{user.name}</h2>
          <p style={{ margin: '4px 0', fontWeight: '500' }}>{user.course}</p>
          
          <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Branch</p>
              <p style={{ margin: '0', fontWeight: '500' }}>{user.branch}</p>
            </div>
            <div>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Gender</p>
              <p style={{ margin: '0', fontWeight: '500' }}>{user.gender === 'M' ? 'Male' : user.gender === 'F' ? 'Female' : user.gender}</p>
            </div>
            <div>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Father's Name</p>
              <p style={{ margin: '0', fontWeight: '500' }}>{user.fatherName}</p>
            </div>
            <div>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>DOA / DOB</p>
              <p style={{ margin: '0', fontWeight: '500' }}>{user.dob || user.doa}</p>
            </div>
            <div>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Quota / Caste</p>
              <p style={{ margin: '0', fontWeight: '500' }}>{user.quota} / {user.caste}</p>
            </div>
            <div>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Mobile Number</p>
              <p style={{ margin: '0', fontWeight: '500' }}>{user.mobile}</p>
            </div>
            <div>
              <p style={{ margin: '0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Email ID</p>
              <p style={{ margin: '0', fontWeight: '500' }}>{user.email || 'N/A'}</p>
            </div>
          </div>
          
          <div style={{ marginTop: '16px', padding: '16px', background: 'var(--bg-color)', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>Bio</h3>
            <p style={{ margin: 0 }}>{user.bio || 'Student at Swarna Bharathi Institute of Science & Technology.'}</p>
          </div>
        </div>
      </div>
      <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        Viewing mode only. To edit your data, go to Settings.
      </div>
    </div>
  );
}
