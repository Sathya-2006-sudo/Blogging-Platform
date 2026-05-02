import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSave = async (status = 'published') => {
    setSaving(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': localStorage.getItem('token')
        },
        body: JSON.stringify({ title, content, status })
      });
      if (!res.ok) throw new Error('Failed to save');
      const post = await res.json();
      navigate(`/post/${post._id}`);
    } catch (err) {
      setError('Failed to save post. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Write a Post</h1>
        {error && <p style={styles.error}>{error}</p>}
        <input
          type="text"
          placeholder="Post title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={styles.titleInput}
        />
        <textarea
          placeholder="Write your story..."
          value={content}
          onChange={e => setContent(e.target.value)}
          style={styles.contentInput}
        />
        <div style={styles.actions}>
          <button onClick={() => handleSave('draft')} disabled={saving} style={styles.draftBtn}>
            {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button onClick={() => handleSave('published')} disabled={saving} style={styles.publishBtn}>
            {saving ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </main>
    </>
  );
}

const styles = {
  main: { maxWidth: '720px', margin: '0 auto', padding: '2rem 1rem' },
  heading: { fontSize: '1.5rem', marginBottom: '1.5rem' },
  error: { color: '#d32f2f', fontSize: '0.9rem' },
  titleInput: { width: '100%', padding: '0.8rem', fontSize: '1.2rem', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '1rem' },
  contentInput: { width: '100%', minHeight: '300px', padding: '1rem', fontSize: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontFamily: 'inherit', resize: 'vertical' },
  actions: { display: 'flex', gap: '1rem', marginTop: '1rem' },
  draftBtn: { padding: '0.7rem 1.5rem', background: '#fff', border: '1px solid #333', borderRadius: '4px', cursor: 'pointer' },
  publishBtn: { padding: '0.7rem 1.5rem', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};
