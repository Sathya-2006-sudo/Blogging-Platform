import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout } = useAuth();
  const { posts, loading } = usePosts();
  const [bio, setBio] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
    else setBio(user.bio || '');
  }, [user]);

  const handleSaveBio = async () => {
    setSaving(true);
    try {
      await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': localStorage.getItem('token')
        },
        body: JSON.stringify({ bio })
      });
    } catch (err) {
      console.error('Failed to update bio');
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Profile</h1>
        <div style={styles.info}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
        <div style={styles.bioSection}>
          <label style={styles.label}>Bio</label>
          <textarea value={bio} onChange={e => setBio(e.target.value)} style={styles.textarea} />
          <button onClick={handleSaveBio} disabled={saving} style={styles.btn}>{saving ? 'Saving...' : 'Save Bio'}</button>
        </div>
        <button onClick={() => { logout(); navigate('/login'); }} style={styles.logoutBtn}>Logout</button>
        
        <h2 style={styles.subheading}>My Posts</h2>
        {loading ? <p>Loading...</p> : posts.map(post => <PostCard key={post._id} post={post} />)}
      </main>
    </>
  );
}

const styles = {
  main: { maxWidth: '720px', margin: '0 auto', padding: '2rem 1rem' },
  heading: { fontSize: '1.5rem', marginBottom: '1rem' },
  info: { marginBottom: '1.5rem', color: '#555' },
  bioSection: { marginBottom: '1.5rem' },
  label: { fontSize: '0.9rem', color: '#555', display: 'block', marginBottom: '0.5rem' },
  textarea: { width: '100%', minHeight: '100px', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', fontFamily: 'inherit' },
  btn: { marginTop: '0.5rem', padding: '0.5rem 1rem', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  logoutBtn: { padding: '0.5rem 1rem', background: '#fff', border: '1px solid #d32f2f', color: '#d32f2f', borderRadius: '4px', cursor: 'pointer', marginTop: '1rem' },
  subheading: { fontSize: '1.2rem', marginTop: '2rem', marginBottom: '1rem' }
};
