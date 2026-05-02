import { useState, useEffect } from 'react';
import { useComments } from '../hooks/useComments';

export default function CommentSection({ postId, user }) {
  const { comments, loading, loadComments, addComment, updateComment, deleteComment } = useComments(postId);
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');

  useEffect(() => { loadComments(); }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    await addComment(content);
    setContent('');
  };

  const startEdit = (comment) => {
    setEditingId(comment._id);
    setEditContent(comment.content);
  };

  const handleUpdate = async (id) => {
    await updateComment(id, editContent);
    setEditingId(null);
  };

  if (loading) return <p>Loading comments...</p>;

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Comments</h2>
      {user && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Write a comment..."
            style={styles.textarea}
          />
          <button type="submit" style={styles.btn}>Post Comment</button>
        </form>
      )}
      <div style={styles.comments}>
        {comments.map(comment => (
          <div key={comment._id} style={styles.comment}>
            {editingId === comment._id ? (
              <>
                <textarea value={editContent} onChange={e => setEditContent(e.target.value)} style={styles.textarea} />
                <button onClick={() => handleUpdate(comment._id)} style={styles.btn}>Save</button>
                <button onClick={() => setEditingId(null)} style={styles.cancelBtn}>Cancel</button>
              </>
            ) : (
              <>
                <p style={styles.commentContent}>{comment.content}</p>
                <div style={styles.commentMeta}>
                  <span>{comment.author?.name}</span> · <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                  {user?._id === comment.author?._id && (
                    <>
                      <button onClick={() => startEdit(comment)} style={styles.editBtn}>Edit</button>
                      <button onClick={() => deleteComment(comment._id)} style={styles.deleteBtn}>Delete</button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { marginTop: '3rem', borderTop: '1px solid #eee', paddingTop: '2rem' },
  heading: { fontSize: '1.2rem', marginBottom: '1rem' },
  form: { marginBottom: '2rem' },
  textarea: { width: '100%', minHeight: '80px', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', fontFamily: 'inherit' },
  btn: { marginTop: '0.5rem', padding: '0.5rem 1rem', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { marginTop: '0.5rem', marginLeft: '0.5rem', padding: '0.5rem 1rem', background: '#fff', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' },
  comments: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  comment: { padding: '1rem', background: '#f9f9f9', borderRadius: '4px' },
  commentContent: { marginBottom: '0.5rem' },
  commentMeta: { fontSize: '0.85rem', color: '#666', display: 'flex', gap: '0.5rem', alignItems: 'center' },
  editBtn: { background: 'none', border: 'none', color: '#333', cursor: 'pointer', fontSize: '0.85rem' },
  deleteBtn: { background: 'none', border: 'none', color: '#d32f2f', cursor: 'pointer', fontSize: '0.85rem' }
};
