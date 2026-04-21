import React from "react";
import Stories from "../components/Stories";
import Post from "../components/Post";
import profilePic from "../assets/profile.jpg"; // 👈 static image

function Home({
  posts,
  addNotification,
  removeNotification
}) {
  return (
    <>
      <Stories />
      <div className="feed">
        {posts.map((post) => (
          <Post
            key={post.id}
            post={post}
            addNotification={addNotification}
            removeNotification={removeNotification}
            profileImage={profilePic} // 👈 pass static image here
          />
        ))}
      </div>
    </>
  );
}

export default Home;