import { useState } from "react";
import "./App.css";

export default function App() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="dashboard-container">
      {/* Notifications Overlay */}
      {notificationsOpen && (
        <div className="notifications-overlay" onClick={() => setNotificationsOpen(false)}>
          <div className="notifications-panel glass" onClick={e => e.stopPropagation()}>
            <h3>Notifications</h3>
            <ul>
              <li>New follower: @jane_doe</li>
              <li>Post "Sunset vibes" got 120 likes</li>
              <li>Story "Travel Diary" reached 1.5k views</li>
              <li>New comment on post "Beach Day"</li>
            </ul>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <header className="top-bar glass">
        <h1 className="logo">InstaDash</h1>
        <button
          className="icon-btn notification-btn"
          onClick={() => setNotificationsOpen(!notificationsOpen)}
          aria-label="Notifications"
          title="Notifications"
        >
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            className="icon bell-icon"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
        <div className="profile-mini glass">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile avatar"
            className="profile-avatar"
          />
          <span>lohith_45</span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="main-grid">
        {/* Stories Analytics */}
        <section className="glass card stories-analytics">
          <h2>Stories Analytics</h2>
          <div className="stories-list">
            {[
              { title: "Travel Diary", views: 1500, completion: 80 },
              { title: "Daily Life", views: 900, completion: 67 },
              { title: "Food & Recipes", views: 1200, completion: 75 },
              { title: "Fitness", views: 1100, completion: 70 },
            ].map(({ title, views, completion }) => (
              <div key={title} className="story-analytics-item">
                <strong>{title}</strong>
                <span>{views} views</span>
                <div className="progress-bar">
                  <div
                    className="progress-bar-filled"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Followers Growth Chart */}
        <section className="glass card followers-growth">
          <h2>Followers Growth</h2>
          <svg
            viewBox="0 0 200 100"
            className="growth-chart"
            aria-label="Followers growth chart"
          >
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fca3cc" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path
              d="M 0 80 Q 30 10 60 40 T 120 50 T 180 20 L 200 80 Z"
              fill="url(#gradient)"
              stroke="#fca3cc"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="growth-labels">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </section>

        {/* Post Performance Metrics */}
        <section className="glass card post-performance">
          <h2>Post Performance</h2>
          <ul>
            <li>
              <strong>Likes:</strong> 2,350 <span className="neon">↑ 12%</span>
            </li>
            <li>
              <strong>Comments:</strong> 380 <span className="neon">↑ 8%</span>
            </li>
            <li>
              <strong>Shares:</strong> 120 <span className="neon">↑ 15%</span>
            </li>
            <li>
              <strong>Saves:</strong> 560 <span className="neon">↑ 10%</span>
            </li>
          </ul>
        </section>

        {/* Engagement Rate */}
        <section className="glass card engagement-rate">
          <h2>Engagement Rate</h2>
          <div className="circular-progress">
            <svg viewBox="0 0 36 36" className="circular-chart pink">
              <path
                className="circle-bg"
                d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="circle"
                strokeDasharray="68, 100"
                d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">
                68%
              </text>
            </svg>
          </div>
          <p>Your engagement rate increased this month.</p>
        </section>

        {/* Profile Panel */}
        <section className="glass card profile-panel">
          <div className="profile-main">
            <img
              src="https://i.pravatar.cc/120"
              alt="profile"
              className="profile-large"
            />
            <div>
              <h2>lohith_45</h2>
              <p>Frontend Developer & UI/UX Designer</p>
              <p>🌙 Building beautiful digital experiences</p>
            </div>
          </div>
          <button className="btn-primary neon-btn">Edit Profile</button>
        </section>
      </main>
    </div>
  );
}
