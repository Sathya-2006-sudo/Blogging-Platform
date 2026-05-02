import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError('Registration failed. Email may already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main style={styles.main}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h1 style={styles.heading}>Register</h1>
          {error && <p style={styles.error}>{error}</p>}
          <label style={styles.label}>Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={styles.input} />
          <label style={styles.label}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={styles.input} />
          <label style={styles.label}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} style={styles.input} />
          <button type="submit" disabled={loading} style={styles.button}>{loading ? 'Creating account...' : 'Register'}</button>
        </form>
      </main>
    </>
  );
}

const styles = {
  main: { maxWidth: '400px', margin: '0 auto', padding: '2rem 1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  heading: { fontSize: '1.5rem', marginBottom: '1rem' },
  error: { color: '#d32f2f', fontSize: '0.9rem' },
  label: { fontSize: '0.9rem', color: '#555' },
  input: { padding: '0.6rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95rem' },
  button: { padding: '0.7rem', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.95rem' }
};
