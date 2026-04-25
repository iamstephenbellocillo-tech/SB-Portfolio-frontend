import { useState, useEffect, useRef } from 'react';
import axios from '../../api';

const inputStyle = {
  display: 'block',
  width: '100%',
  backgroundColor: 'var(--bg-primary)',
  border: '1px solid var(--border)',
  borderRadius: '3px',
  padding: '0.65rem 0.85rem',
  color: 'var(--text-primary)',
  fontSize: '0.95rem',
  fontFamily: 'Inter, sans-serif',
  marginBottom: '1rem',
};

const labelStyle = {
  display: 'block',
  color: 'var(--text-secondary)',
  fontSize: '0.7rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  marginBottom: '0.35rem',
};

const btn = (extra = {}) => ({
  backgroundColor: 'var(--bg-secondary)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border)',
  padding: '0.45rem 1rem',
  cursor: 'pointer',
  fontSize: '0.72rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  fontFamily: 'Inter, sans-serif',
  borderRadius: '3px',
  ...extra,
});

const modalBtnStyle = {
  backgroundColor: 'var(--bg-card)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-light)',
  padding: '0.6rem 1.3rem',
  cursor: 'pointer',
  fontSize: '0.75rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  fontFamily: 'Inter, sans-serif',
  borderRadius: '3px',
};

export default function AdminPortfolio() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ title: '', description: '' });
  const [newFiles, setNewFiles] = useState([]);
  const [newPreviews, setNewPreviews] = useState([]);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '' });
  const [addFiles, setAddFiles] = useState([]);
  const [addPreviews, setAddPreviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const editFileRef = useRef();
  const addFileRef = useRef();

  useEffect(() => {
    axios.get('/api/portfolio').then((res) => {
      setItems(res.data);
      if (res.data.length > 0) setSelected(res.data[0]);
      setLoading(false);
    });
  }, []);

  const selectItem = (item) => {
    setSelected(item);
    setEditing(false);
    setNewFiles([]);
    setNewPreviews([]);
  };

  const startEdit = () => {
    setDraft({ title: selected.title, description: selected.description || '' });
    setNewFiles([]);
    setNewPreviews([]);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setNewFiles([]);
    setNewPreviews([]);
  };

  const handleEditImages = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setNewFiles((p) => [...p, ...files]);
    setNewPreviews((p) => [...p, ...files.map((f) => URL.createObjectURL(f))]);
    e.target.value = '';
  };

  const removeNewImage = (i) => {
    setNewFiles((p) => p.filter((_, idx) => idx !== i));
    setNewPreviews((p) => p.filter((_, idx) => idx !== i));
  };

  const deleteExistingImage = async (imageId) => {
    await axios.delete(`/api/portfolio/${selected.id}/images/${imageId}`);
    const updated = { ...selected, images: selected.images.filter((img) => img.id !== imageId) };
    setSelected(updated);
    setItems((prev) => prev.map((it) => (it.id === selected.id ? updated : it)));
  };

  const saveEdit = async () => {
    setSaving(true);
    const data = new FormData();
    data.append('title', draft.title);
    data.append('description', draft.description);
    newFiles.forEach((f) => data.append('images', f));
    const res = await axios.put(`/api/portfolio/${selected.id}`, data);
    setSelected(res.data);
    setItems((prev) => prev.map((it) => (it.id === res.data.id ? res.data : it)));
    setEditing(false);
    setNewFiles([]);
    setNewPreviews([]);
    setSaving(false);
  };

  const handleAddImages = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setAddFiles((p) => [...p, ...files]);
    setAddPreviews((p) => [...p, ...files.map((f) => URL.createObjectURL(f))]);
    e.target.value = '';
  };

  const removeAddImage = (i) => {
    setAddFiles((p) => p.filter((_, idx) => idx !== i));
    setAddPreviews((p) => p.filter((_, idx) => idx !== i));
  };

  const resetModal = () => {
    setShowModal(false);
    setForm({ title: '', description: '' });
    setAddFiles([]);
    setAddPreviews([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    const data = new FormData();
    data.append('title', form.title);
    data.append('description', form.description);
    addFiles.forEach((f) => data.append('images', f));
    const res = await axios.post('/api/portfolio', data);
    setItems((prev) => [res.data, ...prev]);
    setSelected(res.data);
    resetModal();
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/portfolio/${id}`);
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    setSelected(next.length > 0 ? next[0] : null);
    setEditing(false);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 68px)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 68px)' }}>
      {/* Sidebar */}
      <aside style={{ width: '260px', minWidth: '260px', backgroundColor: 'var(--bg-sidebar)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Projects</span>
          <button onClick={() => setShowModal(true)} title="Add project" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border-light)', width: '26px', height: '26px', cursor: 'pointer', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', flexShrink: 0 }}>+</button>
        </div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {items.length === 0 ? (
            <p style={{ padding: '1.5rem 1rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>No projects yet. Click + to add one.</p>
          ) : items.map((item) => (
            <div key={item.id} onClick={() => selectItem(item)} style={{ padding: '0.9rem 1rem', cursor: 'pointer', borderBottom: '1px solid var(--border)', backgroundColor: selected?.id === item.id ? 'var(--bg-card)' : 'transparent', borderLeft: selected?.id === item.id ? '3px solid var(--text-primary)' : '3px solid transparent', transition: 'background-color 0.15s' }}>
              <p style={{ color: selected?.id === item.id ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '0.88rem', fontWeight: selected?.id === item.id ? '500' : '300', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</p>
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '2.5rem 3rem' }}>
        {selected ? (
          <div style={{ maxWidth: '800px' }}>
            {/* Header row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', gap: '1rem' }}>
              {editing ? (
                <input
                  value={draft.title}
                  onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                  style={{ ...inputStyle, fontSize: '1.6rem', fontFamily: 'Playfair Display, serif', marginBottom: 0, flex: 1, padding: '0.4rem 0.7rem' }}
                />
              ) : (
                <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', lineHeight: '1.2' }}>{selected.title}</h2>
              )}

              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                {editing ? (
                  <>
                    <button onClick={cancelEdit} style={btn()}>Cancel</button>
                    <button onClick={saveEdit} disabled={saving} style={btn({ backgroundColor: 'var(--text-primary)', color: 'var(--bg-card)', border: 'none' })}>
                      {saving ? 'Saving…' : 'Save'}
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={startEdit} style={btn()}>Edit</button>
                    <button onClick={() => handleDelete(selected.id)} style={btn({ color: 'var(--text-secondary)' })}>Delete</button>
                  </>
                )}
              </div>
            </div>

            <div style={{ width: '50px', height: '1px', backgroundColor: 'var(--border)', marginBottom: '2rem' }} />

            {/* Description */}
            {editing ? (
              <textarea
                value={draft.description}
                onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
                placeholder="Project description..."
                style={{ ...inputStyle, minHeight: '120px', resize: 'vertical', marginBottom: '1.75rem' }}
              />
            ) : (
              selected.description && (
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.9', fontSize: '1rem', whiteSpace: 'pre-wrap', fontWeight: '300', marginBottom: '2rem' }}>
                  {selected.description}
                </p>
              )
            )}

            {/* Existing images */}
            {selected.images?.map((img) => (
              <div key={img.id} style={{ position: 'relative', marginBottom: '1.25rem' }}>
                <img src={img.image_url} alt="" style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', display: 'block', borderRadius: '2px' }} />
                {editing && (
                  <button
                    onClick={() => deleteExistingImage(img.id)}
                    style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: 'rgba(0,0,0,0.6)', color: '#fff', border: 'none', borderRadius: '3px', padding: '4px 10px', cursor: 'pointer', fontSize: '0.72rem', letterSpacing: '0.08em', fontFamily: 'Inter, sans-serif' }}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            {/* New image previews (edit mode) */}
            {editing && (
              <div style={{ marginTop: '0.5rem' }}>
                {newPreviews.length > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    {newPreviews.map((src, i) => (
                      <div key={i} style={{ position: 'relative' }}>
                        <img src={src} alt="" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '2px', border: '1px solid var(--border)' }} />
                        <button type="button" onClick={() => removeNewImage(i)} style={{ position: 'absolute', top: '3px', right: '3px', width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.55)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
                      </div>
                    ))}
                  </div>
                )}
                <div onClick={() => editFileRef.current.click()} style={{ border: '1px dashed var(--border-light)', borderRadius: '2px', padding: '0.9rem', textAlign: 'center', cursor: 'pointer', backgroundColor: 'var(--bg-secondary)' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>+ Add more images</p>
                </div>
                <input ref={editFileRef} type="file" accept="image/*" multiple onChange={handleEditImages} style={{ display: 'none' }} />
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            <p style={{ color: 'var(--text-secondary)' }}>Select a project or add one with +</p>
          </div>
        )}
      </main>

      {/* Add Project Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={(e) => e.target === e.currentTarget && resetModal()}>
          <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', width: '90%', maxWidth: '540px', padding: '2rem', borderRadius: '6px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1.75rem', fontSize: '1.4rem' }}>Add Project</h3>
            <form onSubmit={handleSubmit}>
              <label style={labelStyle}>Title *</label>
              <input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required style={inputStyle} placeholder="Project title" />
              <label style={labelStyle}>Description</label>
              <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }} placeholder="Describe your project..." />
              <label style={labelStyle}>Images</label>
              {addPreviews.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  {addPreviews.map((src, i) => (
                    <div key={i} style={{ position: 'relative' }}>
                      <img src={src} alt="" style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '2px', border: '1px solid var(--border)' }} />
                      <button type="button" onClick={() => removeAddImage(i)} style={{ position: 'absolute', top: '3px', right: '3px', width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.55)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
                    </div>
                  ))}
                </div>
              )}
              <div onClick={() => addFileRef.current.click()} style={{ border: '1px dashed var(--border-light)', borderRadius: '2px', padding: '1rem', textAlign: 'center', cursor: 'pointer', marginBottom: '1.75rem', backgroundColor: 'var(--bg-primary)' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{addPreviews.length > 0 ? `${addPreviews.length} image${addPreviews.length > 1 ? 's' : ''} — click to add more` : 'Click to upload images (multiple allowed)'}</p>
              </div>
              <input ref={addFileRef} type="file" accept="image/*" multiple onChange={handleAddImages} style={{ display: 'none' }} />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button type="button" onClick={resetModal} style={{ ...modalBtnStyle, backgroundColor: 'transparent', border: '1px solid var(--border)' }}>Cancel</button>
                <button type="submit" disabled={submitting} style={modalBtnStyle}>{submitting ? 'Saving...' : 'Add Project'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
