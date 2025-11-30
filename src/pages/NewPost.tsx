import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { savePost } from "../utils/posts";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const nav = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Title and content are required");
      return;
    }

    await savePost({ title, content }); 
    nav("/"); 
  }

  return (
    <div className="container">
      <h2>Create new post</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your post..."
          rows={8}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <div>
          <button className="btn" type="submit">Publish</button>
        </div>
      </form>
    </div>
  );
}
