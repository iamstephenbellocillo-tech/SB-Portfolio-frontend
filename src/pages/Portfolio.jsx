import { useState, useEffect } from 'react';
import axios from '../api';

export default function Portfolio() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/portfolio').then((res) => {
      setItems(res.data);
      if (res.data.length > 0) setSelected(res.data[0]);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 68px)' }}>
        <p style={{ color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 68px)' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: '260px',
          minWidth: '260px',
          backgroundColor: 'var(--bg-sidebar)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Owner strip */}
        <div
          style={{
            padding: '1rem',
            borderBottom: '1px solid var(--border)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontFamily: 'Playfair Display, serif', letterSpacing: '0.04em', marginBottom: '0.1rem' }}>
            Stephen Bellocillo
          </p>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}>
            NetSuite Developer
          </p>
        </div>

        <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
            Projects
          </span>
        </div>

        <div style={{ overflowY: 'auto', flex: 1 }}>
          {items.length === 0 ? (
            <p style={{ padding: '1.5rem 1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              No projects yet.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                style={{
                  padding: '0.9rem 1rem',
                  cursor: 'pointer',
                  borderBottom: '1px solid var(--border)',
                  backgroundColor: selected?.id === item.id ? 'var(--bg-card)' : 'transparent',
                  borderLeft: selected?.id === item.id ? '3px solid var(--text-primary)' : '3px solid transparent',
                  transition: 'background-color 0.15s',
                }}
              >
                <p
                  style={{
                    color: selected?.id === item.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontSize: '0.88rem',
                    fontWeight: selected?.id === item.id ? '500' : '300',
                    letterSpacing: '0.02em',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.title}
                </p>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '2.5rem 3rem' }}>
        {selected ? (
          <div style={{ maxWidth: '800px' }}>
            <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', lineHeight: '1.2', marginBottom: '1rem' }}>
              {selected.title}
            </h2>
            <div style={{ width: '50px', height: '1px', backgroundColor: 'var(--border)', marginBottom: '2rem' }} />

            {selected.description && (
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.9', fontSize: '1rem', whiteSpace: 'pre-wrap', fontWeight: '300', marginBottom: '2rem' }}>
                {selected.description}
              </p>
            )}

            {selected.images?.map((img, i) => (
              <img
                key={i}
                src={img.image_url}
                alt={`${selected.title} ${i + 1}`}
                style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', display: 'block', borderRadius: '2px', marginBottom: '1.25rem' }}
              />
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            <p style={{ color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>Select a project from the sidebar.</p>
          </div>
        )}
      </main>
    </div>
  );
}
