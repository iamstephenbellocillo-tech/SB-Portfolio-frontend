import { useState } from 'react';
import axios from '../api';

const labelStyle = {
  display: 'block',
  fontSize: '0.72rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--text-secondary)',
  marginBottom: '0.4rem',
};

const inputStyle = {
  display: 'block',
  width: '100%',
  backgroundColor: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: '3px',
  padding: '0.7rem 0.9rem',
  color: 'var(--text-primary)',
  fontSize: '0.92rem',
  fontFamily: 'Inter, sans-serif',
  marginBottom: '1.25rem',
};

export default function Contact() {
  const [form, setForm] = useState({ email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      await axios.post('/api/contact', form);
      setStatus('success');
      setForm({ email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '620px', margin: '0 auto', padding: '4rem 2rem 6rem' }}>
      <h1
        style={{
          fontSize: '2.5rem',
          color: 'var(--text-primary)',
          marginBottom: '0.6rem',
        }}
      >
        Contact
      </h1>
      <p
        style={{
          color: 'var(--text-secondary)',
          fontSize: '0.92rem',
          lineHeight: '1.7',
          marginBottom: '0.75rem',
        }}
      >
        Have a project in mind or want to get in touch? Fill out the form below.
      </p>
      <div style={{ width: '50px', height: '1px', backgroundColor: 'var(--border)', marginBottom: '2.5rem' }} />

      {status === 'success' && (
        <div
          style={{
            backgroundColor: 'rgba(74,164,104,0.08)',
            border: '1px solid rgba(74,164,104,0.3)',
            borderRadius: '3px',
            padding: '0.9rem 1.1rem',
            marginBottom: '1.75rem',
            color: '#2e7d4f',
            fontSize: '0.88rem',
            letterSpacing: '0.02em',
          }}
        >
          Message sent! I'll get back to you soon.
        </div>
      )}

      {status === 'error' && (
        <div
          style={{
            backgroundColor: 'rgba(192,57,43,0.06)',
            border: '1px solid #E8B4B0',
            borderRadius: '3px',
            padding: '0.9rem 1.1rem',
            marginBottom: '1.75rem',
            color: '#C0392B',
            fontSize: '0.88rem',
          }}
        >
          Failed to send. Please try again or email directly at iamstephenbellocillo@gmail.com
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Your Email *</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="you@example.com"
          style={inputStyle}
        />

        <label style={labelStyle}>Subject *</label>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          placeholder="What's this about?"
          style={inputStyle}
        />

        <label style={labelStyle}>Message *</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          placeholder="Your message..."
          rows={6}
          style={{ ...inputStyle, resize: 'vertical', marginBottom: '1.75rem' }}
        />

        <button
          type="submit"
          disabled={submitting}
          style={{
            backgroundColor: 'var(--text-primary)',
            color: 'var(--bg-card)',
            border: 'none',
            borderRadius: '3px',
            padding: '0.8rem 2rem',
            fontSize: '0.82rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: submitting ? 'not-allowed' : 'pointer',
            fontFamily: 'Inter, sans-serif',
            opacity: submitting ? 0.6 : 1,
          }}
        >
          {submitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
