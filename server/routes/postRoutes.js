const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware'); // Import the middleware
const {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} = require('../controllers/postController');

// Define routes
// Anyone can view posts
router.get('/', getAllPosts);
router.get('/:id', getPostById);

// Only logged-in users can create, update, or delete posts
router.post('/', auth, createPost); // 'auth' middleware is applied here
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);

module.exports = router;