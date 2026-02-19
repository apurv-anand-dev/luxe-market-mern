import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`http://localhost:5000/products/${id}`);
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    try {
      const url = `http://localhost:5000/products/${id}/favorite`;
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      if (!isFavorite) {
        await axios.post(url, {}, config);
        setIsFavorite(true);
      } else {
        await axios.delete(url, config);
        setIsFavorite(false);
      }
    } catch (error) {
      console.error("Error updating favorites", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div style={styles.loaderContainer}>
      <div style={styles.spinner}></div>
    </div>
  );

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.circleBlur}></div>
      
      <div style={styles.contentCard}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          ← Back to Collection
        </button>

        <div style={styles.layout}>
          {/* Left Column: Image Showcase */}
          <div style={styles.imageSection}>
            <div style={styles.imageBadge}>Premium Quality</div>
            <img src={product.image} alt={product.title} style={styles.image} />
          </div>

          {/* Right Column: Product Info */}
          <div style={styles.infoSection}>
            <div style={styles.textStack}>
              <span style={styles.category}>Official Store Item</span>
              <h1 style={styles.title}>{product.title}</h1>
              <div style={styles.priceContainer}>
                <span style={styles.currency}>$</span>
                <span style={styles.priceText}>{product.price}</span>
              </div>
              <div style={styles.divider}></div>
              <p style={styles.description}>{product.description}</p>
            </div>

            {/* Action Row - Now only with Favorite Button */}
            <div style={styles.actionRow}>
              <button
                onClick={toggleFavorite}
                style={{
                  ...styles.favBtn,
                  color: isFavorite ? "#fff" : "#6366f1",
                  borderColor: "#6366f1",
                  backgroundColor: isFavorite ? "#6366f1" : "transparent",
                  boxShadow: isFavorite ? "0 10px 15px -3px rgba(99, 102, 241, 0.3)" : "none"
                }}
              >
                {isFavorite ? "❤️ In Your Wishlist" : "🤍 Add to Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    fontFamily: "'Inter', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  circleBlur: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    filter: "blur(120px)",
    opacity: "0.1",
    top: "-100px",
    right: "-100px",
  },
  contentCard: {
    width: "100%",
    maxWidth: "1100px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    borderRadius: "32px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.08)",
    padding: "40px",
    border: "1px solid rgba(255, 255, 255, 0.5)",
    zIndex: 1,
  },
  backBtn: {
    background: "none",
    border: "none",
    color: "#64748b",
    fontSize: "0.95rem",
    fontWeight: "600",
    cursor: "pointer",
    marginBottom: "30px",
    transition: "color 0.2s",
  },
  layout: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "60px",
    alignItems: "center", // Centered vertically for better balance
  },
  imageSection: {
    position: "relative",
    backgroundColor: "#fff",
    borderRadius: "24px",
    padding: "20px",
    boxShadow: "inset 0 0 40px rgba(0,0,0,0.02)",
    display: "flex",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    maxHeight: "500px",
    objectFit: "contain",
    borderRadius: "16px",
  },
  imageBadge: {
    position: "absolute",
    top: "20px",
    right: "20px",
    backgroundColor: "#1e293b",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: "50px",
    fontSize: "0.7rem",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  infoSection: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  category: {
    color: "#6366f1",
    fontWeight: "700",
    fontSize: "0.85rem",
    textTransform: "uppercase",
    letterSpacing: "2px",
    display: "block",
    marginBottom: "12px",
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: "800",
    color: "#0f172a",
    lineHeight: "1.1",
    marginBottom: "20px",
  },
  priceContainer: {
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "24px",
  },
  currency: {
    fontSize: "1.2rem",
    fontWeight: "600",
    marginTop: "6px",
    marginRight: "2px",
    color: "#475569",
  },
  priceText: {
    fontSize: "2.5rem",
    fontWeight: "800",
    color: "#0f172a",
  },
  divider: {
    height: "1px",
    backgroundColor: "#e2e8f0",
    width: "100%",
    marginBottom: "24px",
  },
  description: {
    fontSize: "1.1rem",
    lineHeight: "1.7",
    color: "#475569",
    marginBottom: "40px",
  },
  actionRow: {
    display: "flex",
  },
  favBtn: {
    flex: 1,
    padding: "18px",
    border: "2px solid",
    borderRadius: "16px",
    fontSize: "1.1rem",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  loaderContainer: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "5px solid #f3f3f3",
    borderTop: "5px solid #6366f1",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  }
};

export default ProductDetail;