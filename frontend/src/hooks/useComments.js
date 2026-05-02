import { useState } from 'react';
import api from '../utils/api';

export function useComments(postId) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadComments = async () => {
    try {
      const res = await api.get(`/comments/post/${postId}`);
      setComments(res.data);
    } catch (err) {
      console.error('Failed to load comments', err);
    } finally {
      setLoading(false);
    }
  };

  const addComment = async (content) => {
    const res = await api.post(`/comments/post/${postId}`, { content });
    setComments([...comments, res.data]);
    return res.data;
  };

  const updateComment = async (id, content) => {
    const res = await api.put(`/comments/${id}`, { content });
    setComments(comments.map(c => c._id === id ? res.data : c));
    return res.data;
  };

  const deleteComment = async (id) => {
    await api.delete(`/comments/${id}`);
    setComments(comments.filter(c => c._id !== id));
  };

  return { comments, loading, loadComments, addComment, updateComment, deleteComment };
}
