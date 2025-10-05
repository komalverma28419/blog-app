import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const PostDetailPage = () => {
  const { id } = useParams(); 
  const { user } = useAuth(); 
  const navigate = useNavigate(); 

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`/api/posts/${id}`);
        setPost(response.data);
      } catch (err) {
        setError('Failed to fetch post. It may not exist.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleDelete = async () => {
  
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.delete(`/api/posts/${id}`);
        alert('Post deleted successfully');
        navigate('/'); 
      } catch (err) {
        alert('Failed to delete the post.');
        console.error(err);
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!post) return <div>Post not found.</div>;

   // Check if the logged-in user is the author of the post
  const isAuthor = user && user.id === post.author._id;

  return (
    <div className="post-detail-container">
      <h1>{post.title}</h1>
      <p className="post-detail-meta">
        By {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}
      </p>

      {isAuthor && (
        <div className="post-actions">
          <Link to={`/post/${post._id}/edit`} className="edit-btn">Edit</Link>
          <button onClick={handleDelete} className="delete-btn">Delete</button>
        </div>
      )}

      {post.imageURL && <img src={post.imageURL} alt={post.title} className="post-detail-image" />}
      <div className="post-detail-content">
        
        {post.content.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </div>
  );
};

export default PostDetailPage;