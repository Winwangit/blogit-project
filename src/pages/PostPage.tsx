import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPostById, BlogPost } from "../utils/posts";

export default function PostPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    async function fetchPost() {
      if (id) {
        const p = await getPostById(id);
        setPost(p);
      }
    }
    fetchPost();
  }, [id]);

  if (!post) return <div>Loading post...</div>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <p>
        <strong>Created At:</strong> {new Date(post.createdAt).toLocaleString()}
      </p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}
