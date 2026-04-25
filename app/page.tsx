"use client";

import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isActive = email.trim() !== "" && password.trim() !== "";

  const handleLogin = () => {
    if (!isActive) return;
    alert("Logging in...");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* SVG LOGO (leaf attached to "o") */}
        <div style={{ marginBottom: "25px" }}>
          <svg width="220" height="80" viewBox="0 0 600 200">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7b2c8e" />
                <stop offset="100%" stopColor="#3b82c4" />
              </linearGradient>

              <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82c4" />
                <stop offset="100%" stopColor="#7ed6f7" />
              </linearGradient>
            </defs>

            {/* "mang" */}
            <text x="0" y="140" fontSize="140" fontWeight="700" fill="url(#grad1)">
              mang
            </text>

            {/* group for "o" + leaf */}
            <g transform="translate(420, 0)">
              <text y="140" fontSize="140" fontWeight="700" fill="url(#grad2)">
                o
              </text>

              {/* attached leaf */}
              <ellipse
                cx="85"
                cy="18"
                rx="18"
                ry="11"
                fill="#ff5a3c"
                transform="rotate(-25 85 18)"
              />
            </g>
          </svg>
        </div>

        {/* EMAIL */}
        <input
          type="text"
          placeholder="email / username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          onFocus={(e) => (e.target.style.border = "1px solid #3b82c4")}
          onBlur={(e) => (e.target.style.border = "1px solid #e5e5e5")}
        />

        {/* PASSWORD */}
        <div style={styles.passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ ...styles.input, marginBottom: 0 }}
            onFocus={(e) => (e.target.style.border = "1px solid #3b82c4")}
            onBlur={(e) => (e.target.style.border = "1px solid #e5e5e5")}
          />

          <span
            style={styles.eye}
            onClick={() => setShowPassword(!showPassword)}
          >
            👁
          </span>
        </div>

        {/* BUTTON */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            onClick={handleLogin}
            style={{
              ...styles.button,
              background: isActive ? "#3b82c4" : "#d9d9d9",
              cursor: isActive ? "pointer" : "not-allowed",
            }}
            onMouseEnter={(e) => {
              if (isActive) e.currentTarget.style.opacity = "0.9";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "1";
            }}
          >
            Log In
          </button>
        </div>

        {/* FORGOT */}
        <p style={styles.forgot}>Forgot your password?</p>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    background: "#f7f7f7",
    padding: "40px",
    borderRadius: "12px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #e5e5e5",
    background: "#ffffff",
    outline: "none",
    fontSize: "13px",
  },

  passwordWrapper: {
    position: "relative",
    marginBottom: "15px",
  },

  eye: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    fontSize: "14px",
  },

  button: {
    width: "110px",
    padding: "7px",
    border: "none",
    borderRadius: "6px",
    color: "#ffffff",
    marginTop: "12px",
    fontWeight: "500",
    fontSize: "13px",
    transition: "0.2s",
  },

  forgot: {
    marginTop: "15px",
    fontSize: "12px",
    color: "#3b82c4",
    cursor: "pointer",
  },
};