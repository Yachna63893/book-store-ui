import { useState, useEffect } from "react";
import BookCard from "./BookCard.jsx";

export default function App() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [defaultBooks, setDefaultBooks] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(false); // spinner state

  const categories = [
    "Fiction",
    "Science",
    "Technology",
    "History",
    "Romance",
    "Kids",
    "Comics",
  ];

  // ✅ Fetch books from Google Books API
  const fetchBooks = (query, setter) => {
    setLoading(true);
    fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=20`)
      .then((res) => res.json())
      .then((data) => {
        if (data.items) {
          setter(
            data.items.map((item) => ({
              id: item.id,
              title: item.volumeInfo.title,
              author: item.volumeInfo.authors
                ? item.volumeInfo.authors.join(", ")
                : "Unknown Author",
              price: item.saleInfo.retailPrice
                ? `$${item.saleInfo.retailPrice.amount}`
                : "N/A",
              img: item.volumeInfo.imageLinks?.thumbnail
                ? item.volumeInfo.imageLinks.thumbnail
                : "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/600px-No-Image-Placeholder.svg.png",
            }))
          );
        } else setter([]);
      })
      .catch((err) => console.error("Error fetching books:", err))
      .finally(() => setLoading(false));
  };

  // Load default books
  useEffect(() => {
    fetchBooks("bestsellers", setDefaultBooks);
  }, []);

  // Handle typing in search
  useEffect(() => {
    if (search.trim() !== "") {
      fetchBooks(search, setBooks);
      setActiveCategory(null);
    } else {
      setBooks([]);
    }
  }, [search]);

  // Handle category click
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setSearch("");
    fetchBooks(category, setBooks);
  };

  // ===== Styles =====
  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    padding: "20px",
  };

  const searchStyle = {
    margin: "20px auto 10px",
    display: "block",
    padding: "8px 12px",
    width: "60%",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "16px",
  };

  const categoryContainer = {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "20px",
  };

  const categoryButton = (isActive) => ({
    backgroundColor: isActive ? "#0088cc" : "#e5e5e5",
    color: isActive ? "white" : "#333",
    border: "none",
    borderRadius: "5px",
    padding: "8px 14px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "0.3s",
  });

  // ✅ Navbar button style (fixes #/ issue)
  const navButtonStyle = {
    background: "transparent",
    border: "none",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  };

  const titleStyle = {
    fontSize: "32px",
    marginTop: "20px",
  };

  const suggestionText = {
    color: "#555",
    marginTop: "10px",
    fontStyle: "italic",
  };

  const spinnerStyle = {
    border: "4px solid #f3f3f3",
    borderTop: "4px solid #0088cc",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    animation: "spin 1s linear infinite",
    margin: "40px auto",
  };

  const listToShow =
    search.trim() === "" && books.length === 0 ? defaultBooks : books;

  return (
    <div style={{ textAlign: "center" }}>
      {/* ===== Navbar ===== */}
      <nav
        style={{
          backgroundColor: "#0088cc",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 40px",
          position: "sticky",
          top: 0,
          zIndex: 10,
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>📚 BookHaven</h2>
        <div style={{ display: "flex", gap: "20px" }}>
          <button style={navButtonStyle}>Home</button>
          <button style={navButtonStyle}>Categories</button>
          <button style={navButtonStyle}>About</button>
          <button style={navButtonStyle}>Contact</button>
        </div>
      </nav>

      {/* ===== Main Content ===== */}
      <h1 style={titleStyle}>📚 Book Store UI</h1>
      <p style={suggestionText}>
        Search for your favorite books or explore categories below 👇
      </p>

      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchStyle}
      />

      {/* ===== Category Buttons ===== */}
      <div style={categoryContainer}>
        {categories.map((category) => (
          <button
            key={category}
            style={categoryButton(activeCategory === category)}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* ===== Spinner ===== */}
      {loading && <div style={spinnerStyle}></div>}

      {/* ===== Book List ===== */}
      {!loading && (
        <div style={containerStyle}>
          {listToShow.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      )}

      {!loading && listToShow.length === 0 && (
        <p style={{ color: "#777", marginTop: "20px" }}>
          No books found for “{search || activeCategory}”
        </p>
      )}

      {/* ===== Footer ===== */}
      <footer
        style={{
          backgroundColor: "#0088cc",
          color: "white",
          padding: "10px",
          marginTop: "30px",
          boxShadow: "0 -2px 8px rgba(0,0,0,0.2)",
        }}
      >
        © 2025 BookHaven | Designed by You 💙
      </footer>

      {/* Spinner animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
