import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const error = params.get('error');

  useEffect(() => {
    if (!loading && user) navigate('/');
  }, [user, loading, navigate]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 68px)',
        padding: '2rem',
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          padding: '3rem 2.5rem',
          width: '100%',
          maxWidth: '380px',
          textAlign: 'center',
          borderRadius: '4px',
        }}
      >
        <h1
          style={{
            fontSize: '1.75rem',
            color: 'var(--text-primary)',
            marginBottom: '0.5rem',
          }}
        >
          Admin Login
        </h1>

        <div
          style={{
            width: '40px',
            height: '1px',
            backgroundColor: 'var(--text-secondary)',
            margin: '1rem auto 1.75rem',
          }}
        />

        {error === 'unauthorized' && (
          <p
            style={{
              color: '#c0745a',
              fontSize: '0.82rem',
              marginBottom: '1.5rem',
              border: '1px solid #6b3d2e',
              padding: '0.6rem 1rem',
              borderRadius: '2px',
              backgroundColor: 'rgba(192,116,90,0.08)',
            }}
          >
            Access denied. Only the portfolio owner can log in.
          </p>
        )}

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            marginBottom: '2rem',
            lineHeight: '1.6',
          }}
        >
          Sign in with your Google account to manage portfolio content.
        </p>

        <a
          href={`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/auth/google`}
          style={{ textDecoration: 'none' }}
        >
          <button
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-light)',
              padding: '0.85rem 1.5rem',
              cursor: 'pointer',
              fontSize: '0.88rem',
              letterSpacing: '0.06em',
              fontFamily: 'Inter, sans-serif',
              borderRadius: '2px',
              transition: 'border-color 0.2s',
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
      <path
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
        fill="#34A853"
      />
      <path
        d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"
        fill="#EA4335"
      />
    </svg>
  );
}
