import { useState, useEffect } from 'react';
import api from '../utils/api';

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const res = await api.get('/posts');
      setPosts(res.data);
    } catch (err) {
      console.error('Failed to load posts', err);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (postData) => {
    const res = await api.post('/posts', postData);
    setPosts([res.data, ...posts]);
    return res.data;
  };

  const updatePost = async (id, postData) => {
    const res = await api.put(`/posts/${id}`, postData);
    setPosts(posts.map(p => p._id === id ? res.data : p));
    return res.data;
  };

  const deletePost = async (id) => {
    await api.delete(`/posts/${id}`);
    setPosts(posts.filter(p => p._id !== id));
  };

  return { posts, loading, createPost, updatePost, deletePost, loadPosts };
}
