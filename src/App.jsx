import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import BottomNav from "./components/BottomNav";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import AddPost from "./pages/AddPost";
import Notifications from "./pages/Notifications";
import About from "./pages/About";
import Reels from "./pages/Reels";

import "./index.css";

function App() {
  /* ================= AUTH ================= */
  const [loggedIn, setLoggedIn] = useState(false);

  /* ================= PROFILE IMAGE =================
     ❗ DO NOT persist blob URLs (prevents ERR_FILE_NOT_FOUND)
  =================================================== */
  const [profileImage, setProfileImage] = useState(
    "https://i.pravatar.cc/150?img=5"
  );

  /* ================= POSTS ================= */
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "ankit_gupta",
      image: "https://picsum.photos/400/300?1",
      caption: "First post 🚀",
    },
  ]);

  function addNewPost(post) {
    setPosts((prev) => [post, ...prev]);
  }

  /* ================= NOTIFICATIONS ================= */
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("notifications");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  function addNotification(notification) {
    setNotifications((prev) => [notification, ...prev]);
  }

  function removeNotification(id) {
    setNotifications((prev) =>
      prev.filter((n) => n.id !== id)
    );
  }

  function clearNotifications() {
    setNotifications([]);
  }

  /* ================= LOGIN ================= */
  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  /* ================= APP ================= */
  return (
    <BrowserRouter>
      <div className="app">
        <Header profileImage={profileImage} />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                posts={posts}
                addNotification={addNotification}
                removeNotification={removeNotification}
                profileImage={profileImage}
              />
            }
          />

          <Route path="/search" element={<Search />} />

          <Route path="/reels" element={<Reels />} />

          <Route
            path="/add"
            element={<AddPost onAddPost={addNewPost} />}
          />

          <Route
            path="/notifications"
            element={
              <Notifications
                notifications={notifications}
                clearNotifications={clearNotifications}
              />
            }
          />

          <Route
            path="/profile"
            element={
              <Profile
                profileImage={profileImage}
                setProfileImage={setProfileImage}
              />
            }
          />

          <Route
            path="/about"
            element={<About profileImage={profileImage} />}
          />
        </Routes>

        <BottomNav notificationCount={notifications.length} />
      </div>
    </BrowserRouter>
  );
}

export default App;
