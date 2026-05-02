const express = require('express');
const router = express.Router();
const { getPosts, getPost, createPost, updatePost, deletePost, getUserPosts } = require('../controllers/postController');
const auth = require('../middleware/auth');

router.get('/', getPosts);
router.get('/my-posts', auth, getUserPosts);
router.get('/:id', getPost);
router.post('/', auth, createPost);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);

module.exports = router;
