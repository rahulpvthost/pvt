import { useRef, useState } from "react";

function CreatePost({ title, content, setTitle, setContent, setImage, onCreate }) {
  const [mode, setMode] = useState("Question");
  const fileRef = useRef(null);

  return (
    <section className="create-box">
      <h2><span className="pen">✎</span> Create Post</h2>
      <div className="post-type">
      <button className={mode === "Question" ? "selected" : ""} onClick={() => setMode("Question")}>
  <b>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7" />
      <circle cx="12" cy="17.5" r="0.6" />
    </svg>
  </b>
  Question
</button>

<button className={mode === "Discussion" ? "selected" : ""} onClick={() => setMode("Discussion")}>
  <b>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 6h14v9H10l-4 3v-3H5z" />
    </svg>
  </b>
  Discussion
</button>
      </div>
      <textarea
        className="post-text"
        placeholder="What's your question or topic?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      {title && <input className="post-title" value={title} onChange={(e) => setTitle(e.target.value)} />}
      <div className="create-actions">
        <button className="improve"><span>✣</span> Improve with AI <b>→</b></button>
        <div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => setImage(e.target.files[0] || null)} />
          <button className="attach" onClick={() => fileRef.current?.click()}>
            <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="1.5"/><path d="m3 17 5-5 4 4 3-3 6 4"/></svg>
            Attach Image
          </button>
          <button className="post-button" onClick={() => onCreate(mode)}>＋ Post</button>
        </div>
      </div>
    </section>
  );
}

export default CreatePost;