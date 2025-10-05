import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const EditPostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch the existing post data to populate the form
    const fetchPost = async () => {
      try {
        const response = await api.get(`/api/posts/${id}`);
        const { title, imageURL, content } = response.data;
        setTitle(title);
        setImageURL(imageURL || '');
        setContent(content);
      } catch (err) {
        setError('Failed to load post data.');
      }
    };
    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const updatedData = { title, imageURL, content };
      // Use PUT request to update the post
      await api.put(`/api/posts/${id}`, updatedData);
      alert('Post updated successfully!');
      navigate(`/post/${id}`);
    } catch (err) {
      setError('Failed to update post.');
    } finally {
      setLoading(false);
    }
  };

  if (error) return <div style={{ color: 'red' }}>{error}</div>

  return (
    <div className="form-container">
      <h1>Edit Post</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="imageURL">Image URL (Optional)</label>
          <input id="imageURL" type="url" value={imageURL} onChange={(e) => setImageURL(e.target.value)} />
        </div>
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} required rows="10"></textarea>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Updating...' : 'Update Post'}
        </button>
      </form>
    </div>
  );
};

export default EditPostPage;