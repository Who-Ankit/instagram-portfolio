import React from "react";
import { Link } from "react-router-dom";

function BottomNav({ notificationCount }) {
  return (
    <div className="bottom-nav">
      <Link to="/">🏠</Link>
      <Link to="/search">🔍</Link>
      <Link to="/add">➕</Link>

      <Link to="/notifications" style={{ position: "relative" }}>
        ❤️
        {notificationCount > 0 && (
          <span className="badge">{notificationCount}</span>
        )}
      </Link>
       <Link to="/about">ℹ️</Link>
        <Link to="/reels">🎬</Link>

      <Link to="/profile">👤</Link>
    </div>
  );
}

export default BottomNav;
