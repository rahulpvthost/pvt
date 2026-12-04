function Rightbar({ posts }) {
  return (
    <aside className="rightbar">
      <section className="right-card trending-card">
        <div className="right-card-title"><h3><span>⇡</span> Trending Posts</h3><button>See all →</button></div>
      </section>
      <section className="right-card contributors-card">
        <div className="right-card-title">
          <h3>
            <span>♛</span> Top Contributors</h3>
          <button>See all →</button></div>
        
      </section>
      {posts.length === 0 && <div className="right-card empty-right">No recent posts</div>}
    </aside>
  );
}

export default Rightbar;