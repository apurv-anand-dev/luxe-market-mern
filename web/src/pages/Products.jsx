import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loaded, setLoaded] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const fetchProducts = async () => {
    try {
      setLoaded(false);
      const { data } = await axios.get(
        `http://localhost:5000/products?search=${search}&page=${page}&limit=8`
      );
      setProducts(data.products);
      setTotalPages(data.totalPages);
      setTimeout(() => setLoaded(true), 100);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, page]);

  return (
    <div style={styles.container}>
      {/* Modern Gradient Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.brand}>
          LUXE<span style={styles.brandAccent}>MARKET</span>
        </div>
        <div style={styles.navActions}>
          <input
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            style={styles.searchInput}
          />
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </nav>

      <main style={styles.main}>
        <header style={styles.hero}>
          <h1 style={styles.heroTitle}>Discover New <span style={styles.textGradient}>Style</span></h1>
          <div style={styles.accentBar}></div>
        </header>

        <div style={styles.grid}>
          {products.map((product, idx) => (
            <div
              key={product._id}
              style={{
                ...styles.card,
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${idx * 50}ms`
              }}
            >
              <div style={styles.imageBox}>
                <img src={product.image} alt={product.title} style={styles.image} />
                <div style={styles.priceBadge}>${product.price}</div>
              </div>
              <div style={styles.cardInfo}>
                <h3 style={styles.prodTitle}>{product.title}</h3>
                <Link to={`/products/${product._id}`} style={{textDecoration: 'none'}}>
                  <button style={styles.buyBtn}>Explore Details</button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.pagination}>
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            style={{...styles.pageBtn, background: page === 1 ? '#e2e8f0' : '#6366f1'}}
          >
            Previous
          </button>
          <span style={styles.pageCount}>Page <b>{page}</b> of {totalPages}</span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            style={{...styles.pageBtn, background: page === totalPages ? '#e2e8f0' : '#6366f1'}}
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: { backgroundColor: "#fcfcfd", minHeight: "100vh", fontFamily: "'Inter', sans-serif" },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 6%",
    backgroundColor: "#fff",
    boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  brand: { fontSize: "1.3rem", fontWeight: "900", letterSpacing: "1px", color: "#1e293b" },
  brandAccent: { color: "#6366f1" },
  navActions: { display: "flex", gap: "15px" },
  searchInput: {
    padding: "10px 20px",
    borderRadius: "12px",
    border: "2px solid #f1f5f9",
    outline: "none",
    backgroundColor: "#f8fafc",
    width: "250px",
  },
  logoutBtn: {
    padding: "10px 18px",
    backgroundColor: "#fff1f2",
    color: "#e11d48",
    border: "none",
    borderRadius: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },
  main: { maxWidth: "1300px", margin: "0 auto", padding: "40px 6%" },
  hero: { textAlign: "center", marginBottom: "60px" },
  heroTitle: { fontSize: "3rem", fontWeight: "900", color: "#0f172a", margin: 0 },
  textGradient: {
    background: "linear-gradient(90deg, #6366f1, #ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  accentBar: { width: "60px", height: "5px", background: "#6366f1", margin: "20px auto", borderRadius: "10px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "35px" },
  card: {
    backgroundColor: "#fff",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
    transition: "all 0.4s ease",
  },
  imageBox: { height: "280px", position: "relative", overflow: "hidden", backgroundColor: "#f8fafc" },
  image: { width: "100%", height: "100%", objectFit: "cover" },
  priceBadge: {
    position: "absolute",
    bottom: "15px",
    right: "15px",
    background: "#fff",
    padding: "8px 15px",
    borderRadius: "12px",
    fontWeight: "800",
    fontSize: "1.1rem",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  cardInfo: { padding: "25px" },
  prodTitle: { fontSize: "1.1rem", fontWeight: "700", color: "#1e293b", marginBottom: "20px" },
  buyBtn: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(90deg, #6366f1, #a855f7)",
    color: "#fff",
    border: "none",
    borderRadius: "14px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(99, 102, 241, 0.2)",
  },
  pagination: { marginTop: "80px", display: "flex", justifyContent: "center", alignItems: "center", gap: "30px" },
  pageBtn: {
    padding: "12px 25px",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },
  pageCount: { color: "#64748b" },
};

export default Products;