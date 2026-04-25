import { useState, useEffect } from 'react';
import axios from '../api';

const SECTION_HEADERS = [
  'PROFESSIONAL SUMMARY',
  'TECHNICAL SKILLS',
  'PROFESSIONAL EXPERIENCE',
  'KEY PROJECTS',
  'EDUCATION',
];

function ResumeContent({ text }) {
  if (!text) return <p style={{ color: 'var(--text-secondary)' }}>No content yet.</p>;

  const lines = text.split('\n');

  return (
    <div>
      {lines.map((line, i) => {
        const trimmed = line.trim();

        if (SECTION_HEADERS.includes(trimmed)) {
          return (
            <div key={i} style={{ marginTop: i === 0 ? 0 : '2.5rem', marginBottom: '1rem' }}>
              <h2
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                }}
              >
                {trimmed}
              </h2>
              <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border)' }} />
            </div>
          );
        }

        if (trimmed.startsWith('- ')) {
          return (
            <div key={i} style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.3rem' }}>
              <span style={{ color: 'var(--text-secondary)', flexShrink: 0, marginTop: '0.15rem' }}>–</span>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.7', fontWeight: '300', margin: 0 }}>
                {trimmed.slice(2)}
              </p>
            </div>
          );
        }

        if (trimmed === '') {
          return <div key={i} style={{ height: '0.4rem' }} />;
        }

        const isJobTitle = trimmed.includes(' — ');
        const isDateRange = /^(January|February|March|April|May|June|July|August|September|October|November|December|\d{4})/.test(trimmed);

        if (isJobTitle) {
          return (
            <p
              key={i}
              style={{
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                fontWeight: '500',
                marginTop: '1.5rem',
                marginBottom: '0.15rem',
                fontFamily: 'Playfair Display, serif',
              }}
            >
              {trimmed}
            </p>
          );
        }

        if (isDateRange) {
          return (
            <p
              key={i}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem',
                fontStyle: 'italic',
              }}
            >
              {trimmed}
            </p>
          );
        }

        return (
          <p
            key={i}
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.93rem',
              lineHeight: '1.75',
              fontWeight: '300',
              marginBottom: '0.2rem',
            }}
          >
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

export default function About() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/about').then((res) => {
      setContent(res.data.content || '');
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
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '4rem 2rem 6rem' }}>
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            color: 'var(--text-primary)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '0.6rem',
          }}
        >
          Stephen Bellocillo
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          NetSuite Developer · SuiteScript · JavaScript · ERP Integrations
        </p>
        <div style={{ width: '50px', height: '1px', backgroundColor: 'var(--text-secondary)', margin: '1.5rem auto 0' }} />
      </div>

      <ResumeContent text={content} />
    </div>
  );
}
