import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>BlogPlatform</Link>
        <div style={styles.links}>
          <Link to="/" style={styles.link}>Home</Link>
          {user ? (
            <>
              <Link to="/create" style={styles.link}>Write</Link>
              <Link to="/profile" style={styles.link}>Profile</Link>
              <button onClick={handleLogout} style={styles.button}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.link}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: { background: '#fff', borderBottom: '1px solid #e0e0e0', padding: '1rem 0' },
  container: { maxWidth: '960px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' },
  logo: { fontSize: '1.25rem', fontWeight: 'bold', color: '#333', textDecoration: 'none' },
  links: { display: 'flex', gap: '1rem', alignItems: 'center' },
  link: { color: '#555', textDecoration: 'none', fontSize: '0.95rem' },
  button: { background: 'none', border: '1px solid #ccc', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }
};
