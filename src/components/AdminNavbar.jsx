import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const navLink = ({ isActive }) => ({
  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
  textDecoration: 'none',
  fontSize: '0.78rem',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: isActive ? '500' : '300',
  borderBottom: isActive ? '1px solid var(--text-primary)' : '1px solid transparent',
  paddingBottom: '2px',
  transition: 'color 0.2s',
});

export default function AdminNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <nav
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
        padding: '0 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '68px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Left: brand + nav links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.2rem',
              color: 'var(--text-primary)',
              letterSpacing: '0.06em',
            }}
          >
            Portfolio
          </span>
          <span
            style={{
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              padding: '2px 7px',
              borderRadius: '2px',
            }}
          >
            Admin
          </span>
        </div>

        <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--border)' }} />

        <NavLink to="/admin/portfolio" style={navLink}>Portfolio</NavLink>
        <NavLink to="/admin/about" style={navLink}>About</NavLink>
      </div>

      {/* Right: view site + login status */}
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.72rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              border: '1px solid var(--border)',
              padding: '0.3rem 0.75rem',
              borderRadius: '3px',
            }}
          >
            View Site ↗
          </a>

          <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--border)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#4A90A4',
                boxShadow: '0 0 6px rgba(74,144,164,0.5)',
                flexShrink: 0,
              }}
            />
            {user.photo && (
              <img
                src={user.photo}
                alt={user.name}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-light)',
                }}
              />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}>
                Logged in as
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                {user.name}
              </span>
            </div>
          </div>

          <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--border)' }} />

          <button
            onClick={handleLogout}
            style={{
              backgroundColor: 'transparent',
              color: 'var(--text-secondary)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontFamily: 'Inter, sans-serif',
              padding: 0,
            }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
