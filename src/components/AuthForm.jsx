import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { LogIn, UserPlus, Lock, Mail, User } from "lucide-react";

export function AuthForm() {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
    } catch (err) {
      setError(err.message || "Terjadi kesalahan autentikasi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto 0 auto" }}>
      <div className="card" style={{ padding: "28px" }}>
        {/* Toggle Tabs */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          backgroundColor: "#0d131f",
          borderRadius: "8px",
          padding: "4px",
          marginBottom: "24px"
        }}>
          <button
            onClick={() => { setIsLogin(true); setError(""); }}
            style={{
              padding: "8px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: "600",
              backgroundColor: isLogin ? "var(--bg-card)" : "transparent",
              color: isLogin ? "var(--text-main)" : "var(--text-muted)",
              transition: "all 0.2s ease"
            }}
          >
            Masuk (Login)
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(""); }}
            style={{
              padding: "8px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: "600",
              backgroundColor: !isLogin ? "var(--bg-card)" : "transparent",
              color: !isLogin ? "var(--text-main)" : "var(--text-muted)",
              transition: "all 0.2s ease"
            }}
          >
            Daftar (Register)
          </button>
        </div>

        <h2 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "6px" }}>
          {isLogin ? "Selamat Datang Kembali" : "Buat Akun Dashboard"}
        </h2>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "20px" }}>
          {isLogin
            ? "Masukkan email & password untuk mengelola API Key Anda."
            : "Registrasi sekarang untuk mendapatkan akses API Key MCP."}
        </p>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label className="input-label">Nama Lengkap</label>
              <div style={{ position: "relative" }}>
                <User size={15} style={{ position: "absolute", left: "12px", top: "11px", color: "var(--text-subtle)" }} />
                <input
                  type="text"
                  required
                  placeholder="Budi Santoso"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field"
                  style={{ width: "100%", paddingLeft: "34px" }}
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label className="input-label">Alamat Email</label>
            <div style={{ position: "relative" }}>
              <Mail size={15} style={{ position: "absolute", left: "12px", top: "11px", color: "var(--text-subtle)" }} />
              <input
                type="email"
                required
                placeholder="nama@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                style={{ width: "100%", paddingLeft: "34px" }}
              />
            </div>
          </div>

          <div className="input-group" style={{ marginBottom: "24px" }}>
            <label className="input-label">Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={15} style={{ position: "absolute", left: "12px", top: "11px", color: "var(--text-subtle)" }} />
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                style={{ width: "100%", paddingLeft: "34px" }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: "100%", padding: "10px" }}
          >
            {loading ? "Memproses..." : isLogin ? (
              <><LogIn size={15} /> Masuk ke Dashboard</>
            ) : (
              <><UserPlus size={15} /> Buat Akun & Aktifkan</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
