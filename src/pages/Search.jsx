import React, { useState, useEffect } from "react";

const ACCESS_KEY = "n-LZO4OLlDJIhpDZcmkEpRYobDrCxl-p5rgsVidhBGY";

function Search() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (!query) return;

    const fetchImages = async () => {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${query}&per_page=30&client_id=${ACCESS_KEY}`
      );
      const data = await res.json();
      setImages(data.results || []);
    };

    fetchImages();
  }, [query]);

  return (
    <div className="search">
      <input
        className="search-input"
        placeholder="Search images"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="search-grid">
        {images.map((img) => (
          <img
            key={img.id}
            src={img.urls.small}
            alt={img.alt_description}
          />
        ))}
      </div>
    </div>
  );
}

export default Search;
