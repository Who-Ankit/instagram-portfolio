import React, { useState } from "react";

function AddPost({ onAddPost }) {
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [caption, setCaption] = useState("");

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file)); // 🔑 magic line
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!preview) {
      alert("Please select an image");
      return;
    }

    onAddPost({
      id: Date.now(),
      image: preview, // using local preview URL
      caption,
      username: "ankit_gupta",
    });
  }

  return (
    <div className="add-post">
      <h2>New Post</h2>

      <form onSubmit={handleSubmit}>
        {/* Local file input */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <textarea
          placeholder="Write a caption..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

        <button type="submit">Share</button>
      </form>

      {/* Preview */}
      {preview && (
        <img className="preview" src={preview} alt="preview" />
      )}
    </div>
  );
}

export default AddPost;
