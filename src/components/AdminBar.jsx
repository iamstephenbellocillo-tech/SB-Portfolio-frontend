import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function AdminBar() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-card)',
        borderBottom: '1px solid var(--border)',
        padding: '0.5rem 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: '#4A90A4',
            boxShadow: '0 0 5px rgba(74,144,164,0.6)',
            flexShrink: 0,
          }}
        />
        {user.photo && (
          <img
            src={user.photo}
            alt={user.name}
            style={{ width: '22px', height: '22px', borderRadius: '50%', border: '1px solid var(--border-light)' }}
          />
        )}
        <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: '500', letterSpacing: '0.02em' }}>
          {user.name}
        </span>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          · Admin Mode
        </span>
      </div>

      <Link
        to="/admin/portfolio"
        style={{
          fontSize: '0.7rem',
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          borderBottom: '1px solid transparent',
          paddingBottom: '1px',
          transition: 'color 0.2s',
        }}
      >
        Admin Panel →
      </Link>
    </div>
  );
}
