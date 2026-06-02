import React, { useState, useEffect } from 'react';

const ImageGallery = () => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false); // Yeh track karega ke user ne search kiya hai ya nahi
  const [darkMode, setDarkMode] = useState(false);

  // API Key aapki di hui
  const API_KEY = "YLxt_AKwDHg-9LsAEWVos7t6ZxMQW-85xYm8gf2jS4g";

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?page=1&query=${query}&client_id=${API_KEY}&per_page=12`
      );
      const data = await response.json();
      setImages(data.results || []);
    } catch (error) {
      console.error("Error fetching images:", error);
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={darkMode ? styles.darkContainer : styles.lightContainer}>

      {/* Header Section with Dark/Light Toggle */}
      <header style={styles.header}>
        <h1 style={darkMode ? styles.darkTitle : styles.lightTitle}>React Image Gallery</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={darkMode ? styles.lightButton : styles.darkButton}
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </header>

      {/* Search Form */}
      <form onSubmit={handleSearch} style={styles.searchForm}>
        <input
          type="text"
          placeholder="Search HD images (e.g., Cars, Nature, Coding)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={darkMode ? styles.darkInput : styles.lightInput}
        />
        <button type="submit" style={styles.submitButton}>Search</button>
      </form>

      {/* Main Content Area */}
      <main style={styles.mainContent}>

        {/* 1. Loading State */}
        {loading && (
          <div style={styles.loader}>
            <div style={styles.spinner}></div>
            <p style={darkMode ? { color: '#fff' } : { color: '#333' }}>Loading beautiful images...</p>
          </div>
        )}

        {/* 2. Initial State (Jab tak search na kiya ho) */}
        {!loading && !searched && (
          <p style={darkMode ? styles.darkMessage : styles.lightMessage}>
            Type something in the search bar above to discover amazing photos!
          </p>
        )}

        {/* 3. No Results Found State */}
        {!loading && searched && images.length === 0 && (
          <div style={styles.noResults}>
            <p style={darkMode ? styles.darkMessage : styles.lightMessage}>
              ❌ No results found for "<strong>{query}</strong>". Try another keyword!
            </p>
          </div>
        )}

        {/* 4. Images Grid View */}
        {!loading && images.length > 0 && (
          <div style={styles.grid}>
            {images.map((img) => (
              <div key={img.id} style={darkMode ? styles.darkCard : styles.lightCard}>
                <img
                  src={img.urls.small}
                  alt={img.alt_description}
                  style={styles.image}
                />
                <div style={styles.cardInfo}>
                  <p style={darkMode ? styles.darkText : styles.lightText}>
                    By: {img.user.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

// Internal Inline CSS Styles for Quick Setup
const styles = {
  lightContainer: {
    backgroundColor: '#f8f9fa',
    minHeight: '100vh',
    transition: 'all 0.3s ease',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  darkContainer: {
    backgroundColor: '#121212',
    minHeight: '100vh',
    transition: 'all 0.3s ease',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    display: 'flex',
    justifyContent: 'between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto 30px auto',
    justifyContent: 'space-between'
  },
  lightTitle: { color: '#212529' },
  darkTitle: { color: '#f8f9fa' },
  darkButton: {
    padding: '10px 20px',
    backgroundColor: '#212529',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  lightButton: {
    padding: '10px 20px',
    backgroundColor: '#f8f9fa',
    color: '#212529',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  searchForm: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    maxWidth: '600px',
    margin: '0 auto 40px auto'
  },
  lightInput: {
    flex: 1,
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '16px'
  },
  darkInput: {
    flex: 1,
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #444',
    backgroundColor: '#1e1e1e',
    color: '#fff',
    fontSize: '16px'
  },
  submitButton: {
    padding: '12px 25px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  mainContent: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  lightMessage: { textAlign: 'center', color: '#6c757d', fontSize: '18px', marginTop: '50px' },
  darkMessage: { textAlign: 'center', color: '#aaa', fontSize: '18px', marginTop: '50px' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px'
  },
  lightCard: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  darkCard: {
    backgroundColor: '#1e1e1e',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0,0,0,0.5)'
  },
  image: {
    width: '100%',
    height: '220px',
    objectFit: 'cover'
  },
  cardInfo: { padding: '15px' },
  lightText: { color: '#333', margin: 0, fontSize: '14px' },
  darkText: { color: '#ccc', margin: 0, fontSize: '14px' },
  loader: {
    textAlign: 'center',
    marginTop: '50px'
  },
  spinner: {
    border: '4px solid rgba(0, 0, 0, 0.1)',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    borderLeftColor: '#007bff',
    animation: 'spin 1s linear infinite',
    margin: '0 auto 10px auto'
  },
  noResults: { textAlign: 'center' }
};

// CSS animation chunk handle karne ke liye (Aap isse index.css mein bhi dal sakte hain)
const styleTag = document.createElement('style');
styleTag.innerHTML = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleTag);

export default ImageGallery;