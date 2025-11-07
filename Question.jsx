import React, { useState } from "react";
import "./App.css";

export default function Question() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const filled = [title, desc, tags].filter((val) => val.trim() !== "").length;

    if (filled < 2) {
      setMessage(" Please fill at least two fields before posting.");
      return;
    }

    setMessage("Posted Successfully!");
    setTitle("");
    setDesc("");
    setTags("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <label>Title</label>
      <input
        type="text"
        placeholder="Start your question with how, what, why, etc."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Describe your problem</label>
      <textarea
        placeholder="Explain your problem in detail so others can help you better"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      ></textarea>

      <label>Tags</label>
      <input
        type="text"
        placeholder="Add up to 3 tags (e.g., Java, React)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <button type="submit">Post</button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}
