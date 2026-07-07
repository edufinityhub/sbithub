import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import AppContext from '../context/AppContext';
import { Eye, EyeOff, LogIn, Shield, GraduationCap } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const { setUser } = AppContext.useAppContext();
  const [hallTicket, setHallTicket] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    // Simulate network delay for UX feel
    setTimeout(() => {
      const result = login(hallTicket.trim(), password.trim());
      if (result.success) {
        if (result.userData) {
          setUser(result.userData);
        }
        setSuccess(result.message);
      } else {
        setError(result.message);
        setIsSubmitting(false);
      }
    }, 800);
  };

  return (
    <div style={styles.pageWrapper}>
      {/* Animated gradient background */}
      <div style={styles.bgGradient}></div>

      {/* Floating orbs */}
      <div style={{ ...styles.orb, ...styles.orb1 }}></div>
      <div style={{ ...styles.orb, ...styles.orb2 }}></div>
      <div style={{ ...styles.orb, ...styles.orb3 }}></div>

      {/* Login Card */}
      <div style={{
        ...styles.loginCard,
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
      }}>
        {/* Header */}
        <div style={styles.cardHeader}>
          <div style={styles.logoContainer}>
            <img
              src="/logo.png"
              alt="SBIT Logo"
              style={styles.logoImg}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div style={{ ...styles.logoFallback, display: 'none' }}>
              <GraduationCap size={36} color="white" />
            </div>
          </div>
          <h1 style={styles.title}>SBIT Autonomous</h1>
          <p style={styles.subtitle}>Student Academic Portal</p>
          <div style={styles.divider}></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Error Message */}
          {error && (
            <div style={styles.errorBox}>
              <Shield size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div style={styles.successBox}>
              <Shield size={16} />
              <span>{success}</span>
            </div>
          )}

          {/* Hall Ticket Field */}
          <div style={styles.fieldGroup}>
            <label htmlFor="hallTicket" style={styles.label}>
              Hall Ticket Number
            </label>
            <div style={styles.inputWrapper}>
              <input
                id="hallTicket"
                type="text"
                value={hallTicket}
                onChange={(e) => { setHallTicket(e.target.value.toUpperCase()); setError(''); }}
                placeholder="e.g. 24M61A6717"
                style={styles.input}
                autoComplete="username"
                autoFocus
                disabled={isSubmitting}
              />
              <GraduationCap size={18} style={styles.inputIcon} />
            </div>
          </div>

          {/* Password Field */}
          <div style={styles.fieldGroup}>
            <label htmlFor="password" style={styles.label}>
              Password
            </label>
            <div style={styles.inputWrapper}>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value.toUpperCase()); setError(''); }}
                placeholder="Enter your Hall Ticket Number"
                style={{ ...styles.input, paddingRight: '48px' }}
                autoComplete="current-password"
                disabled={isSubmitting}
              />
              <Shield size={18} style={styles.inputIcon} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p style={styles.hint}>Use your Hall Ticket Number as password</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !hallTicket || !password}
            style={{
              ...styles.submitButton,
              opacity: (isSubmitting || !hallTicket || !password) ? 0.65 : 1,
              cursor: (isSubmitting || !hallTicket || !password) ? 'not-allowed' : 'pointer',
            }}
          >
            {isSubmitting ? (
              <div style={styles.spinner}></div>
            ) : (
              <LogIn size={20} />
            )}
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Footer */}
        <div style={styles.footer}>
          <p style={styles.footerText}>
            Swarna Bharathi Institute of Science & Technology
          </p>
          <p style={styles.footerSubText}>
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>
      </div>

      {/* Inline Animations */}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 30px) scale(1.05); }
          66% { transform: translate(25px, -40px) scale(0.95); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(50px, 50px) scale(1.15); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .login-input:focus {
          outline: none;
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15) !important;
        }
        .login-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
        }
        .login-submit:active:not(:disabled) {
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
  },

  bgGradient: {
    position: 'fixed',
    inset: 0,
    background: 'linear-gradient(-45deg, #0f0c29, #302b63, #24243e, #0f172a)',
    backgroundSize: '400% 400%',
    animation: 'gradientShift 15s ease infinite',
    zIndex: 0,
  },

  orb: {
    position: 'fixed',
    borderRadius: '50%',
    filter: 'blur(80px)',
    opacity: 0.3,
    zIndex: 1,
    pointerEvents: 'none',
  },
  orb1: {
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, #6366f1, transparent)',
    top: '-100px',
    right: '-100px',
    animation: 'float1 20s ease-in-out infinite',
  },
  orb2: {
    width: '350px',
    height: '350px',
    background: 'radial-gradient(circle, #8b5cf6, transparent)',
    bottom: '-50px',
    left: '-80px',
    animation: 'float2 25s ease-in-out infinite',
  },
  orb3: {
    width: '250px',
    height: '250px',
    background: 'radial-gradient(circle, #06b6d4, transparent)',
    top: '40%',
    left: '60%',
    animation: 'float3 18s ease-in-out infinite',
  },

  loginCard: {
    position: 'relative',
    zIndex: 10,
    width: '100%',
    maxWidth: '440px',
    margin: '20px',
    background: 'rgba(15, 23, 42, 0.75)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    padding: '40px 36px',
    boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
  },

  cardHeader: {
    textAlign: 'center',
    marginBottom: '32px',
  },

  logoContainer: {
    width: '72px',
    height: '72px',
    margin: '0 auto 16px',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)',
    overflow: 'hidden',
  },

  logoImg: {
    width: '52px',
    height: '52px',
    objectFit: 'contain',
    filter: 'brightness(0) invert(1)',
  },

  logoFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: '#f8fafc',
    margin: '0 0 4px 0',
    letterSpacing: '-0.5px',
  },

  subtitle: {
    fontSize: '0.95rem',
    color: '#94a3b8',
    margin: 0,
    fontWeight: '400',
  },

  divider: {
    width: '48px',
    height: '3px',
    background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
    borderRadius: '99px',
    margin: '16px auto 0',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },

  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    background: 'rgba(239, 68, 68, 0.12)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    borderRadius: '12px',
    color: '#fca5a5',
    fontSize: '0.875rem',
    fontWeight: '500',
    animation: 'fadeIn 0.3s ease',
  },

  successBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    background: 'rgba(16, 185, 129, 0.12)',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    borderRadius: '12px',
    color: '#6ee7b7',
    fontSize: '0.875rem',
    fontWeight: '500',
  },

  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },

  label: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#cbd5e1',
    letterSpacing: '0.3px',
    textTransform: 'uppercase',
  },

  inputWrapper: {
    position: 'relative',
  },

  input: {
    width: '100%',
    padding: '14px 16px 14px 44px',
    background: 'rgba(30, 41, 59, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    color: '#f1f5f9',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    fontFamily: "'Inter', system-ui, sans-serif",
  },

  inputIcon: {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#64748b',
    pointerEvents: 'none',
  },

  eyeButton: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    transition: 'color 0.2s',
  },

  hint: {
    fontSize: '0.75rem',
    color: '#64748b',
    margin: 0,
    fontStyle: 'italic',
  },

  submitButton: {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontSize: '1rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    transition: 'all 0.2s ease',
    fontFamily: "'Inter', system-ui, sans-serif",
    marginTop: '4px',
    letterSpacing: '0.3px',
  },

  spinner: {
    width: '20px',
    height: '20px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTop: '2px solid white',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },

  footer: {
    marginTop: '28px',
    textAlign: 'center',
    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
    paddingTop: '20px',
  },

  footerText: {
    fontSize: '0.8rem',
    color: '#64748b',
    margin: '0 0 4px 0',
    fontWeight: '500',
  },

  footerSubText: {
    fontSize: '0.7rem',
    color: '#475569',
    margin: 0,
  },
};
