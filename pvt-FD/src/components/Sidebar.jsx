function Sidebar({ user }) {
  const name = user || "rahul";
  return (
    <aside className="sidebar">
      <div className="profile">
        <div className="avatar">{name[0].toUpperCase()}</div>
        <h3>{name}</h3>
        {/* <p>@{name.toLowerCase()}</p> */}
      </div>
      <div className="profile-stats">
        <div><span className="stat-icon">★</span><div><b>245</b><small>Points</small></div></div>
        <div><span className="stat-icon">♜</span><div><b>Level 3</b><small>Solver</small></div></div>
      </div>
      <div className="menu">
        <button className="active"><span>⌂</span> Home</button>
        <button><span>?</span> Questions</button>
        <button><span>◯</span> Discussions</button>
        <button><span>▣</span> Saved</button>
        <button><span>♛</span> Leaderboard</button>
        <button><span>⚙</span> Settings</button>
      </div>
      <div className="ai-card">
        <div className="robot" aria-hidden="true">
  <svg viewBox="0 0 48 48" width="44" height="44">
    <line x1="24" y1="4" x2="24" y2="10" stroke="#111218" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="24" cy="4" r="2.5" fill="#111218" />
    <rect x="3" y="21" width="5" height="10" rx="2" fill="#111218" />
    <rect x="40" y="21" width="5" height="10" rx="2" fill="#111218" />
    <rect x="8" y="10" width="32" height="28" rx="9" fill="#ffffff" stroke="#111218" strokeWidth="2.5" />
    <circle cx="18" cy="24" r="4" fill="#111218" />
    <circle cx="30" cy="24" r="4" fill="#111218" />
    <circle cx="19.2" cy="22.8" r="1.2" fill="#ffffff" />
    <circle cx="31.2" cy="22.8" r="1.2" fill="#ffffff" />
    <path d="M18 32 Q24 36 30 32" fill="none" stroke="#111218" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
</div>
        <h3>SolveUp AI</h3>
        <p>Improve your question,<br/>find similar topics & more!</p>
        <button>Try AI Assistant →</button>
      </div>
    </aside>
  );
}

export default Sidebar;