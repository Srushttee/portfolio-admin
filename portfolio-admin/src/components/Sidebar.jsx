export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">DevAdmin</h2>

      <nav>
        <a className="active">Dashboard</a>
        <a>Projects</a>
        <a>Blog</a>
        <a>Experience</a>
        <a>Settings</a>
      </nav>

      <div className="storage">
        <p>Storage Usage</p>
        <div className="progress">
          <span style={{ width: "65%" }} />
        </div>
        <small>1.2GB / 2GB</small>
      </div>
    </aside>
  );
}
