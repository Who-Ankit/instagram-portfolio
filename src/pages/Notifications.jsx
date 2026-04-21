import React from "react";

function Notifications({ notifications, clearNotifications }) {
  return (
    <div className="notifications">
      <div className="notif-header">
        <h3>Activity</h3>
        {notifications.length > 0 && (
          <button onClick={clearNotifications}>
            Clear all
          </button>
        )}
      </div>

      {notifications.length === 0 && (
        <p className="empty">No activity yet</p>
      )}

      {notifications.map((n) => (
        <div key={n.id} className="notification">
          ❤️ {n.message}
        </div>
      ))}
    </div>
  );
}

export default Notifications;
