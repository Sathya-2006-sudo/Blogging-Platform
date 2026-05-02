import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import Navbar from '../components/Navbar';

export default function Home() {
  const { posts, loading } = usePosts();

  if (loading) return <><Navbar /><p style={styles.loading}>Loading posts...</p></>;

  return (
    <>
      <Navbar />
      <main style={styles.main}>
        <h1 style={styles.heading}>Latest Posts</h1>
        <div style={styles.posts}>
          {posts.length === 0 ? <p>No posts yet.</p> : posts.map(post => <PostCard key={post._id} post={post} />)}
        </div>
      </main>
    </>
  );
}

const styles = {
  loading: { textAlign: 'center', padding: '2rem', color: '#666' },
  main: { maxWidth: '720px', margin: '0 auto', padding: '2rem 1rem' },
  heading: { fontSize: '1.5rem', marginBottom: '1.5rem' },
  posts: { display: 'flex', flexDirection: 'column' }
};
