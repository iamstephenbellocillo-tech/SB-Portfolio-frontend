import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user } = useAuth();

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
      <span
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '1.4rem',
          color: 'var(--text-primary)',
          letterSpacing: '0.06em',
        }}
      >
        Portfolio
      </span>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
              textDecoration: 'none',
              fontSize: '0.8rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontWeight: isActive ? '500' : '300',
              borderBottom: isActive ? '1px solid var(--text-primary)' : '1px solid transparent',
              paddingBottom: '2px',
              transition: 'color 0.2s',
            })}
          >
            {label}
          </NavLink>
        ))}

        {user && (
          <>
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
              <span
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-primary)',
                  fontWeight: '500',
                  letterSpacing: '0.02em',
                }}
              >
                {user.name}
              </span>
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
