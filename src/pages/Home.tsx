import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadPosts, deletePost, BlogPost } from "../utils/posts";

export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  // Load posts from backend
  useEffect(() => {
    async function fetchPosts() {
      const allPosts = await loadPosts();
      setPosts(allPosts);
    }
    fetchPosts();
  }, []);

  // Delete a post
  const handleDelete = async (id: string) => {
    await deletePost(id);
    setPosts(posts.filter((post) => post.id !== id)); 
  };

  return (
    <div>
      <h1>My Blog</h1>
      <Link to="/new">Create New Post</Link>
      <div>
        {posts.length === 0 && <p>No posts yet.</p>}
        {posts.map((post) => (
          <div key={post.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
            <h2>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
            </h2>
            <p>{post.content.substring(0, 100)}...</p>
            <button onClick={() => handleDelete(post.id)} style={{ color: "red" }}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
