import React from "react";
import profilePic from "../assets/profile.jpg"; // 👈 static image

function About() {
  return (
    <div className="about">
      {/* Profile Header */}
      <div className="about-header">
        <img src={profilePic} alt="profile" />
        <h3>ankit_gupta</h3>
        <p>Full Stack Developer</p>

        {/* Download Resume */}
        <a
          href="/resume.pdf"
          download
          className="resume-btn"
        >
          📄 Download Resume
        </a>
      </div>

      {/* About Me */}
      <section>
        <h4>About Me</h4>
        <p>
          I am a Full Stack Developer passionate about building
          real-world products end to end. I enjoy designing clean
          frontend experiences with React and connecting them with
          scalable backend systems.
        </p>
      </section>

      {/* Skills */}
      <section>
        <h4>Skills</h4>
        <div className="about-tags">
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Responsive UI</span>
          <span>State Management</span>
          <span>Java</span>
          <span>Spring Boot</span>
          <span>REST APIs</span>
          <span>SQL</span>
        </div>
      </section>

      {/* Project Info */}
      <section>
        <h4>This Project</h4>
        <p>
          This project is an Instagram-style application built with
          React to simulate a real production app. It includes feeds,
          reels, likes, notifications, profile management, and smooth
          responsive UI — designed as a portfolio-ready product.
        </p>
      </section>
    </div>
  );
}

export default About;