export default function BookCard({ title, author, price, img }) {
  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
    width: "220px",
  };

  const imgStyle = {
    width: "100%",
    height: "300px",
    objectFit: "cover",
  };

  const infoStyle = {
    padding: "10px",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img src={img} alt={title} style={imgStyle} />
      <div style={infoStyle}>
        <h3>{title}</h3>
        <p style={{ color: "#555" }}>by {author}</p>
        <p style={{ fontWeight: "bold", color: "#0077cc" }}>{price}</p>
        <button
          style={{
            background: "#0077cc",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
