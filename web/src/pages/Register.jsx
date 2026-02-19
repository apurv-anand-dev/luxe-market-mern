import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/auth/register",
        { name, email, password }
      );

      localStorage.setItem("token", data.token);
      navigate("/products");
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Background Decor - Matching Login */}
      <div style={styles.accentCircle1}></div>
      <div style={styles.accentCircle2}></div>

      <div style={styles.loginCard}>
        <div style={styles.header}>
          <h1 style={styles.logo}>LUXE<span style={styles.logoThin}>MARKET</span></h1>
          <h2 style={styles.welcomeText}>Create Account</h2>
          <p style={styles.subText}>Join us to start your shopping journey.</p>
        </div>

        {error && <div style={styles.errorBanner}>{error}</div>}

        <form onSubmit={handleRegister} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting} 
            style={{
              ...styles.button,
              opacity: isSubmitting ? 0.7 : 1,
              transform: isSubmitting ? "scale(0.98)" : "scale(1)"
            }}
          >
            {isSubmitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/" style={styles.link}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
    fontFamily: "'Inter', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  accentCircle1: {
    position: "absolute",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    top: "-200px",
    left: "-100px",
    opacity: 0.15,
    zIndex: 0,
  },
  accentCircle2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "#ec4899",
    bottom: "-100px",
    right: "-50px",
    opacity: 0.1,
    zIndex: 0,
  },
  loginCard: {
    width: "100%",
    maxWidth: "420px",
    padding: "40px 48px",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    zIndex: 1,
    border: "1px solid #fff",
  },
  header: {
    textAlign: "center",
    marginBottom: "28px",
  },
  logo: {
    fontSize: "1.6rem",
    fontWeight: "900",
    color: "#1e293b",
    marginBottom: "12px",
    letterSpacing: "1px",
  },
  logoThin: {
    fontWeight: "300",
    color: "#6366f1",
  },
  welcomeText: {
    fontSize: "1.75rem",
    fontWeight: "700",
    color: "#1e293b",
    margin: "0 0 8px 0",
  },
  subText: {
    color: "#64748b",
    fontSize: "0.95rem",
  },
  errorBanner: {
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "0.85rem",
    textAlign: "center",
    marginBottom: "20px",
    border: "1px solid #fecaca",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: "600",
    color: "#475569",
    marginLeft: "4px",
  },
  input: {
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1.5px solid #e2e8f0",
    fontSize: "1rem",
    outline: "none",
    transition: "all 0.2s ease",
    backgroundColor: "#f8fafc",
  },
  button: {
    marginTop: "10px",
    padding: "14px",
    backgroundColor: "#1e293b",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
  footerText: {
    textAlign: "center",
    marginTop: "24px",
    fontSize: "0.9rem",
    color: "#64748b",
  },
  link: {
    color: "#6366f1",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Register;