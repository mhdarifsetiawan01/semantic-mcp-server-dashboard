import React from "react";
import { useAuth } from "../context/AuthContext";
import { Server, LogOut, User as UserIcon, Shield } from "lucide-react";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header style={{
      backgroundColor: "#0d131f",
      borderBottom: "1px solid var(--border-color)",
      padding: "12px 24px"
    }}>
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            backgroundColor: "rgba(59, 130, 246, 0.2)",
            color: "var(--accent-blue)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Server size={18} />
          </div>
          <div>
            <h1 style={{ fontSize: "15px", fontWeight: "700", color: "var(--text-main)", lineHeight: "1.2" }}>
              Semantic MCP Dashboard
            </h1>
            <span style={{ fontSize: "11px", color: "var(--text-subtle)" }}>
              Vercel Frontend • Fly.io Backend
            </span>
          </div>
        </div>

        {/* User profile & actions */}
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
              <div style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                backgroundColor: "#1e293b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-muted)"
              }}>
                <UserIcon size={14} />
              </div>
              <div>
                <div style={{ fontWeight: "600", fontSize: "13px" }}>{user.name}</div>
                <div style={{ fontSize: "11px", color: "var(--text-subtle)" }}>{user.email}</div>
              </div>
              <span className="badge badge-role" style={{ marginLeft: "4px" }}>
                <Shield size={10} /> {user.role}
              </span>
            </div>

            <button onClick={logout} className="btn btn-secondary" style={{ padding: "6px 12px" }}>
              <LogOut size={14} /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
