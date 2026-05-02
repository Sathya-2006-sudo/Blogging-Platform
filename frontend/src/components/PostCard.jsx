import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <article style={styles.card}>
      <Link to={`/post/${post._id}`} style={styles.link}>
        <h2 style={styles.title}>{post.title}</h2>
      </Link>
      <p style={styles.excerpt}>{post.excerpt || post.content.substring(0, 150) + '...'}</p>
      <div style={styles.meta}>
        <span>{post.author?.name}</span> · <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
    </article>
  );
}

const styles = {
  card: { borderBottom: '1px solid #eee', padding: '1.5rem 0' },
  link: { textDecoration: 'none', color: 'inherit' },
  title: { fontSize: '1.3rem', marginBottom: '0.5rem', color: '#222' },
  excerpt: { color: '#555', fontSize: '0.95rem', marginBottom: '0.5rem' },
  meta: { color: '#888', fontSize: '0.85rem' }
};
