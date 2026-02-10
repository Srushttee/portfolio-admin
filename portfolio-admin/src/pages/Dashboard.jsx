export default function Dashboard() {
  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h1>Portfolio Insights</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <div className="filter">
          <button className="active">Last 30 Days</button>
          <button>Last Year</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="icon blue">👁</span>
          <p>Total Views</p>
          <h2>24,592</h2>
          <span className="badge green">+12.5%</span>
        </div>

        <div className="stat-card">
          <span className="icon green">🔗</span>
          <p>Project Clicks</p>
          <h2>3,104</h2>
          <span className="badge green">+8.2%</span>
        </div>

        <div className="stat-card">
          <span className="icon purple">📝</span>
          <p>Active Blog Posts</p>
          <h2>18</h2>
          <span className="badge gray">0%</span>
        </div>

        <div className="stat-card">
          <span className="icon yellow">✉️</span>
          <p>Unread Messages</p>
          <h2>12</h2>
          <span className="badge blue">4 New</span>
        </div>
      </div>

      {/* MIDDLE GRID */}
      <div className="dashboard-grid">
        <div className="card large">
          <div className="card-header">
            <h3>Engagement Trends</h3>
            <span className="legend">● Views ● Clicks</span>
          </div>

          <div className="chart-placeholder">
            📊 Engagement Chart
          </div>
        </div>

        <div className="card">
          <h3>Traffic Sources</h3>

          <div className="traffic-item">
            <span>Google / Direct</span>
            <span>58%</span>
            <div className="bar"><span style={{ width: "58%" }} /></div>
          </div>

          <div className="traffic-item">
            <span>LinkedIn</span>
            <span>24%</span>
            <div className="bar"><span style={{ width: "24%" }} /></div>
          </div>

          <div className="traffic-item">
            <span>GitHub</span>
            <span>12%</span>
            <div className="bar"><span style={{ width: "12%" }} /></div>
          </div>

          <div className="traffic-item">
            <span>Others</span>
            <span>6%</span>
            <div className="bar"><span style={{ width: "6%" }} /></div>
          </div>

          <p className="hint">
            LinkedIn traffic increased by 14% since your last blog post.
          </p>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h3>Top Projects</h3>
            <span className="link">View All</span>
          </div>

          <div className="table-row">
            <span>AI SaaS Dashboard</span>
            <span>1,402 Clicks</span>
            <span>75%</span>
          </div>
        </div>

        <div className="card">
          <h3>Recent Feed</h3>
          <div className="feed">
            <strong>John Doe</strong> sent a contact form submission
            <small>2 hours ago</small>
          </div>
        </div>
      </div>

    </div>
  );
}
