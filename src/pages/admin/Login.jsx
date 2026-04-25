import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../../api';
import { useAuth } from '../../contexts/AuthContext';

const inputStyle = {
  display: 'block',
  width: '100%',
  backgroundColor: 'var(--bg-primary)',
  border: '1px solid var(--border)',
  borderRadius: '3px',
  padding: '0.7rem 0.9rem',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
  fontFamily: 'Inter, sans-serif',
  marginBottom: '0.85rem',
};

export default function AdminLogin() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const urlError = params.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(urlError === 'unauthorized' ? 'Access denied. This account is not authorised.' : '');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate('/');
  }, [user, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await axios.post('/auth/login', { email, password });
      navigate('/admin/portfolio');
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border)',
          padding: '2.5rem',
          width: '100%',
          maxWidth: '400px',
          borderRadius: '6px',
          boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.4rem',
              color: 'var(--text-primary)',
              marginBottom: '0.25rem',
            }}
          >
            Portfolio
          </p>
          <span
            style={{
              fontSize: '0.62rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              padding: '2px 8px',
              borderRadius: '2px',
            }}
          >
            Admin Login
          </span>
        </div>

        {/* Error message */}
        {error && (
          <p
            style={{
              color: '#C0392B',
              fontSize: '0.82rem',
              marginBottom: '1.25rem',
              border: '1px solid #E8B4B0',
              padding: '0.6rem 0.9rem',
              borderRadius: '3px',
              backgroundColor: 'rgba(192,57,43,0.06)',
              textAlign: 'center',
            }}
          >
            {error}
          </p>
        )}

        {/* Email / Password form */}
        <form onSubmit={handleSubmit}>
          <label
            style={{
              display: 'block',
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              marginBottom: '0.35rem',
            }}
          >
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="your@email.com"
            style={inputStyle}
          />

          <label
            style={{
              display: 'block',
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              marginBottom: '0.35rem',
            }}
          >
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            style={{ ...inputStyle, marginBottom: '1.25rem' }}
          />

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              padding: '0.8rem',
              backgroundColor: 'var(--text-primary)',
              color: 'var(--bg-card)',
              border: 'none',
              borderRadius: '3px',
              fontSize: '0.85rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: submitting ? 'not-allowed' : 'pointer',
              fontFamily: 'Inter, sans-serif',
              opacity: submitting ? 0.6 : 1,
            }}
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Divider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            margin: '1.5rem 0',
          }}
        >
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border)' }} />
          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}>or</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border)' }} />
        </div>

        {/* Google SSO */}
        <a href="/auth/google" style={{ textDecoration: 'none' }}>
          <button
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              padding: '0.75rem 1.5rem',
              cursor: 'pointer',
              fontSize: '0.85rem',
              letterSpacing: '0.04em',
              fontFamily: 'Inter, sans-serif',
              borderRadius: '3px',
            }}
          >
            <GoogleIcon />
            Continue with Google
          </button>
        </a>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" />
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853" />
      <path d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05" />
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
    </svg>
  );
}
