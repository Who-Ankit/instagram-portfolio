import React, { useState } from "react";

function Post({
  post,
  addNotification,
  removeNotification,
  profileImage,
}) {
  const [liked, setLiked] = useState(false);
  const [notificationId, setNotificationId] = useState(null);

  function handleLike() {
    if (!liked) {
      const id = Date.now();
      setNotificationId(id);

      addNotification({
        id,
        message: `You liked ${post.username}'s post`,
      });
    } else {
      removeNotification(notificationId);
      setNotificationId(null);
    }

    setLiked(!liked);
  }

  return (
    <div className="post">
      {/* HEADER */}
      <div className="post-header">
        <img
          src={profileImage}
          alt="profile"
          className="avatar-sm"
        />
        <strong>{post.username}</strong>
      </div>

      {/* POST IMAGE */}
      <img
        src={post.image}
        alt="post"
        className="post-image"
      />

      {/* ACTIONS */}
      <div className="post-actions">
        <span onClick={handleLike}>
          {liked ? "❤️" : "🤍"}
        </span>
        &nbsp; 💬 ✈️
      </div>

      {/* CAPTION */}
      <div style={{ padding: "0 10px 10px" }}>
        <strong>{post.username}</strong> {post.caption}
      </div>
    </div>
  );
}

export default Post;
