import React, { useState } from "react";
import "./App.css";

export default function Article() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const filled = [title, content, tags].filter((val) => val.trim() !== "").length;

    if (filled < 2) {
      setMessage("Please fill at least two fields before posting.");
      return;
    }

    setMessage("Article Posted Successfully!");
    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <label>Title</label>
      <input
        type="text"
        placeholder="Enter your article title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Content</label>
      <textarea
        placeholder="Write your article content here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <label>Tags</label>
      <input
        type="text"
        placeholder="Add up to 3 tags (e.g., WebDev, JS)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <button type="submit">Post</button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}
