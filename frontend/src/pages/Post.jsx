import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import CommentSection from '../components/CommentSection';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/posts/${id}`).then(res => {
      setPost(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <><Navbar /><p style={styles.loading}>Loading post...</p></>;
  if (!post) return <><Navbar /><p style={styles.loading}>Post not found.</p></>;

  return (
    <>
      <Navbar />
      <main style={styles.main}>
        <article>
          <h1 style={styles.title}>{post.title}</h1>
          <div style={styles.meta}>
            <span>By {post.author?.name}</span> · <span>{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>
          <div style={styles.content}>{post.content}</div>
        </article>
        <CommentSection postId={id} user={user} />
      </main>
    </>
  );
}

const styles = {
  loading: { textAlign: 'center', padding: '2rem', color: '#666' },
  main: { maxWidth: '720px', margin: '0 auto', padding: '2rem 1rem' },
  title: { fontSize: '2rem', marginBottom: '0.5rem' },
  meta: { color: '#666', fontSize: '0.9rem', marginBottom: '2rem' },
  content: { lineHeight: '1.8', fontSize: '1.05rem', whiteSpace: 'pre-wrap' }
};
