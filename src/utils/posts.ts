export interface BlogPost {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

// Load all posts from backend
export async function loadPosts(): Promise<BlogPost[]> {
  const res = await fetch("http://localhost:5000/posts");
  return res.json();
}

// Get post
export async function getPostById(id: string): Promise<BlogPost | null> {
  const res = await fetch(`http://localhost:5000/posts/${id}`);
  if (!res.ok) return null;
  return res.json();
}

// Save new post
export async function savePost(data: { title: string; content: string }) {
  await fetch("http://localhost:5000/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

// Delete a post
export async function deletePost(id: string) {
  await fetch(`http://localhost:5000/posts/${id}`, { method: "DELETE" });
}
