import React, { useState } from "react";
import Article from "./Article";
import Question from "./Question";
import "./App.css";

export default function NewPost() {
  const [type, setType] = useState("question");

  return (
    <main className="container">
      <h2 className="page-title">New Post</h2>

      {/* Select Post Type */}
      <div className="section">
        <label className="section-title">Select Post Type:</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              value="question"
              checked={type === "question"}
              onChange={(e) => setType(e.target.value)}
            />
            Question
          </label>
          <label>
            <input
              type="radio"
              value="article"
              checked={type === "article"}
              onChange={(e) => setType(e.target.value)}
            />
            Article
          </label>
        </div>
      </div>

      {/* Form Section */}
      <div className="section">
        <label className="section-title">What do you want to ask or share</label>
        <p className="section-desc">
          This section is designed based on the type of the post. For a question,
          the following section would appear.
        </p>

        {type === "question" ? <Question /> : <Article />}
      </div>
    </main>
  );
}
