import React from 'react';
import { Link } from 'react-router-dom';
import './PostCard.css'; 

const PostCard = ({ post }) => {
  const postDate = new Date(post.createdAt).toLocaleDateString();

  return (
    <div className="post-card">
      {post.imageURL && <img src={post.imageURL} alt={post.title} className="post-card-image" />}
      <div className="post-card-content">
        <h2 className="post-card-title">{post.title}</h2>
        <p className="post-card-meta">
  By {post.author?.username || 'Unknown Author'} on {new Date(post.createdAt).toLocaleDateString()}
</p>
        <p className="post-card-excerpt">{post.content.substring(0, 150)}...</p>
      
        <Link to={`/post/${post._id}`} className="read-more-btn">Read More</Link>
      </div>
    </div>
  );
};

export default PostCard;