import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'

export default function Login() {
  const { login } = useAdmin()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const success = await login(username, password);

    if (success) {
      navigate("/");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <img src="/logo.svg" alt="logo-icon" style={{ height: '90px', objectFit: 'contain' }} />
        </div>

        <div style={{ textAlign: "center", marginBottom: "6px" }}>
          <h1 className="login-heading" style={{ fontFamily: "Cinzel, serif", fontSize: "19px", letterSpacing: "0.14em", color: "#E8C840", fontWeight: 700, margin: 0, lineHeight: 1.2, textShadow: "0 2px 10px rgba(0,0,0,0.4)" }}>
            SHIVPRATAP ARTS
          </h1>
          <div style={{ fontFamily: "Cinzel, serif", fontSize: "13px", letterSpacing: "0.24em", color: "#D4A838", fontWeight: 700, marginTop: "4px", lineHeight: 1.2 }}>
            & HANDICRAFTS
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div>
            <label className="login-label">Username</label>
            <input
              type="text"
              className="login-input"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
            />
          </div>
          <div>
            <label className="login-label">Password</label>
            <input
              type="password"
              className="login-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>
          {error && <div className="login-error">{error}</div>}
          <button type="submit" className="login-btn">
            LOGIN
          </button>
        </form>

        <p className="login-sub" style={{ fontFamily: "Lato, sans-serif", color: "#BA9838", fontSize: "12.5px", marginTop: "6px", marginBottom: "24px" }}>
          Admin Panel — Authorized Access Only
        </p>
      </div>
    </div>
  )
}
