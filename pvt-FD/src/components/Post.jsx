function Post({ post, onUpvote, onDownvote }) {
  return (
    <article className="post">
      <div className="vote-column">
        <button onClick={() => onUpvote(post.id)} aria-label="Upvote">⌃</button>
        <b>{post.upvotes - post.downvotes}</b>
        <button onClick={() => onDownvote(post.id)} aria-label="Downvote">⌄</button>
      </div>
      <div className="post-main">
        <div className="post-header">
          <div className="post-author">
            <div className="mini-avatar">{post.author ? post.author[0].toUpperCase() : "R"}</div>
            <div><strong>{post.author}</strong><span> • {post.time}</span></div>
            <em>•</em><span className="post-category">{post.category || "Question"}</span>
          </div>
          <button className="post-menu">•••</button>
        </div>
        <h2>{post.title || post.content}</h2>
        {post.title && <p>{post.content}</p>}
        {post.image && <img src={post.image} alt={post.title} className="post-image" />}
        <div className="post-actions">
          <button>◯ <span>{post.comments || 12}</span></button>
          <button>▣ <span>Save</span></button>
          <button>↗ <span>Share</span></button>
        </div>
      </div>
    </article>
  );
}

export default Post;