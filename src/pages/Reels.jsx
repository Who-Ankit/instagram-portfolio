import React, { useEffect, useRef, useState } from "react";

/* Public, autoplay-safe, Bollywood-style vibe videos */
const VIDEO_SOURCES = [
  "https://media.w3.org/2010/05/sintel/trailer.mp4",
  "https://media.w3.org/2010/05/bunny/trailer.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
];

/* Bollywood-inspired captions */
const CAPTIONS = [
  "Bollywood vibes only 💃🕺",
  "Lights. Camera. Action 🎬",
  "That filmy feel ✨",
  "Drama, swag & emotions 🎭",
  "Dance like a Bollywood hero 🔥",
  "Straight out of a movie 🎥",
  "Romance in the air ❤️",
  "Mass entry energy 😎",
  "Music. Motion. Magic 🎶",
  "Pure cinematic moment 🎞️",
];

function Reels() {
  const [reels, setReels] = useState([]);
  const videoRefs = useRef([]);

  function loadMoreReels() {
    const newReels = VIDEO_SOURCES.map((video, index) => ({
      id: `${Date.now()}-${index}`,
      video,
      caption: CAPTIONS[index % CAPTIONS.length],
    }));

    setReels((prev) => [...prev, ...newReels]);
  }

  /* Initial load */
  useEffect(() => {
    loadMoreReels();
  }, []);

  /* Autoplay visible + infinite scroll */
  useEffect(() => {
    function handleScroll() {
      videoRefs.current.forEach((video) => {
        if (!video) return;

        const rect = video.getBoundingClientRect();
        const isVisible =
          rect.top < window.innerHeight &&
          rect.bottom > 0;

        if (isVisible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300
      ) {
        loadMoreReels();
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, [reels]);

  return (
    <div className="reels">
      {reels.map((reel, index) => (
        <div key={reel.id} className="reel">
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={reel.video}
            muted
            loop
            playsInline
            className="reel-video"
          />
          <div className="reel-overlay">
            {reel.caption}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Reels;
