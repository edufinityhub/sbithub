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
          <p style={{ margin: '4px 0', color: 'var(--text-secondary)' }}>Branch: {user.branch}</p>
          <p style={{ margin: '4px 0', color: 'var(--text-secondary)' }}>Batch: {user.batch}</p>
          
          <div style={{ marginTop: '16px', padding: '16px', background: 'var(--bg-color)', borderRadius: '12px' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>Bio</h3>
            <p style={{ margin: 0 }}>{user.bio}</p>
          </div>
        </div>
      </div>
      <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
        Viewing mode only. To edit your data, go to Settings.
      </div>
    </div>
  );
}
