import { useState, useEffect } from 'react';
import axios from '../../api';

const btn = (extra = {}) => ({
  backgroundColor: 'var(--bg-card)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-light)',
  padding: '0.5rem 1.2rem',
  cursor: 'pointer',
  fontSize: '0.75rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  fontFamily: 'Inter, sans-serif',
  ...extra,
});

export default function AdminAbout() {
  const [content, setContent] = useState('');
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axios.get('/api/about').then((res) => {
      setContent(res.data.content || '');
      setDraft(res.data.content || '');
      setLoading(false);
    });
  }, []);

  const save = async () => {
    const res = await axios.put('/api/about', { content: draft });
    setContent(res.data.content);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 68px)' }}>
        <p style={{ color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '4rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--text-primary)' }}>About</h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {saved && (
            <span style={{ fontSize: '0.75rem', color: '#6aab82', letterSpacing: '0.1em' }}>Saved</span>
          )}
          {!editing ? (
            <button onClick={() => { setDraft(content); setEditing(true); }} style={btn()}>
              Edit
            </button>
          ) : (
            <>
              <button onClick={() => setEditing(false)} style={btn({ backgroundColor: 'transparent', border: '1px solid var(--border)' })}>
                Cancel
              </button>
              <button onClick={save} style={btn()}>Save</button>
            </>
          )}
        </div>
      </div>

      <div style={{ width: '50px', height: '1px', backgroundColor: 'var(--text-secondary)', marginBottom: '2.5rem' }} />

      {editing ? (
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          style={{
            width: '100%',
            minHeight: '320px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border)',
            padding: '1rem',
            color: 'var(--text-primary)',
            fontSize: '1rem',
            lineHeight: '1.85',
            fontFamily: 'Inter, sans-serif',
            resize: 'vertical',
            borderRadius: '2px',
          }}
        />
      ) : (
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.9', fontSize: '1rem', whiteSpace: 'pre-wrap', fontWeight: '300' }}>
          {content || 'No content yet. Click Edit to write your About section.'}
        </p>
      )}
    </div>
  );
}
