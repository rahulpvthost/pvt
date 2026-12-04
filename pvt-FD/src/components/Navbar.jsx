function Navbar({ user, onLogout, search, setSearch }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-mark" aria-label="SolveUp logo">
          <span>≋</span>
        </div>
        <div>
          <h1 className="log1">SolveUp</h1>
          {/* <p>Ask. Solve. Earn. Grow.</p> */}
        </div>
      </div>
      <label className="search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>
        <input
          placeholder="Search questions, topics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <kbd>(Ctrl + K)</kbd>
      </label>
      <div className="nav-actions">
        {/* <button className="notification" aria-label="Notifications">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>
          <span>2</span>
        </button> */}
        <button className="nav-profile">
          <b>{user ? user[0].toUpperCase() : "R"}</b>
          <strong>{user || "rahul"}</strong>
          <svg viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg>
        </button>
        <button className="logout" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;