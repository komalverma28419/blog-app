import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PostCard from '../components/PostCard';

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Make a GET request to our /api/posts endpoint
        const response = await api.get('/api/posts');
        setPosts(response.data);
      } catch (err) {
        setError('Failed to fetch posts. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return <div>Loading posts...</div>;
  }

  // Show an error message if the fetch failed
  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <div className="home-page">
      <h1>Latest Posts</h1>
      {posts.length > 0 ? (
        posts.map(post => <PostCard key={post._id} post={post} />)
      ) : (
        <p>No posts found. Why not create one?</p>
      )}
    </div>
  );
};

export default HomePage;