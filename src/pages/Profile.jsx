import React from "react";
import profilePic from "../assets/profile.jpg";

function Profile() {
  const galleryImages = Array.from({ length: 12 }, (_, i) => {
    return `https://picsum.photos/300/300?random=${i + 50}`;
  });

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <img src={profilePic} alt="profile" style={styles.avatar} />

        <div>
          <h3 style={styles.username}>ankit_gupta</h3>
          <p style={styles.bio}>Frontend Learner</p>

          {/* Buttons */}
          <div style={styles.buttonRow}>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ankitgupta017/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...styles.btn, ...styles.linkedin }}
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                alt="linkedin"
                style={styles.icon}
              />
              LinkedIn
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Who-Ankit"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...styles.btn, ...styles.github }}
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                alt="github"
                style={styles.icon}
              />
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={styles.stats}>
        <div>
          <strong>12</strong>
          <p>Posts</p>
        </div>
        <div>
          <strong>1.2k</strong>
          <p>Followers</p>
        </div>
        <div>
          <strong>180</strong>
          <p>Following</p>
        </div>
      </div>

      {/* Gallery */}
      <div style={styles.grid}>
        {galleryImages.map((img, index) => (
          <img key={index} src={img} alt="gallery" style={styles.gridImg} />
        ))}
      </div>
    </div>
  );
}

/* ================= INLINE CSS ================= */

const styles = {
  container: {
    padding: "16px",
    maxWidth: "600px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
    marginBottom: "16px",
  },

  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
  },

  username: {
    margin: 0,
  },

  bio: {
    margin: "4px 0",
    color: "#555",
  },

  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "8px",
  },

  btn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 12px",
    borderRadius: "6px",
    textDecoration: "none",
    color: "white",
    fontSize: "14px",
    fontWeight: "500",
  },

  icon: {
    width: "16px",
    height: "16px",
  },

  linkedin: {
    backgroundColor: "#0A66C2",
  },

  github: {
    backgroundColor: "#333",
  },

  stats: {
    display: "flex",
    justifyContent: "space-around",
    margin: "16px 0",
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "4px",
  },

  gridImg: {
    width: "100%",
    height: "120px",
    objectFit: "cover",
  },
};

export default Profile;