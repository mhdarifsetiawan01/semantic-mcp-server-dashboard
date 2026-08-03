import React, { useState, useEffect } from "react";
import { apiKeysApi } from "../services/api";
import { Key, Plus, Trash2, Copy, Check, ShieldAlert, CheckCircle2, Clock } from "lucide-react";

export function ApiKeyManager({ onSelectKeyForTester }) {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [label, setLabel] = useState("");
  const [creating, setCreating] = useState(false);

  // Modal State untuk Plaintext Key Baru
  const [newKeyData, setNewKeyData] = useState(null);
  const [copied, setCopied] = useState(false);

  const fetchKeys = async () => {
    try {
      const res = await apiKeysApi.list();
      setKeys(res.data || []);
    } catch (err) {
      setError(err.message || "Gagal memuat API Keys.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleCreateKey = async (e) => {
    e.preventDefault();
    setError("");
    setCreating(true);

    try {
      const res = await apiKeysApi.create(label);
      if (res.data) {
        setNewKeyData(res.data);
        setLabel("");
        fetchKeys();
        if (onSelectKeyForTester) {
          onSelectKeyForTester(res.data.key);
        }
      }
    } catch (err) {
      setError(err.message || "Gagal membuat API Key.");
    } finally {
      setCreating(false);
    }
  };

  const handleRevokeKey = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin menonaktifkan API Key ini? Key ini tidak akan bisa digunakan lagi.")) {
      return;
    }

    try {
      await apiKeysApi.revoke(id);
      fetchKeys();
    } catch (err) {
      alert(err.message || "Gagal menonaktifkan API Key.");
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeKeysCount = keys.filter((k) => k.is_active).length;
  const maxKeys = 3;

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <Key size={18} style={{ color: "var(--accent-blue)" }} />
          Manajemen API Keys
        </div>
        <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
          Kuota Aktif: <strong style={{ color: activeKeysCount >= maxKeys ? "var(--accent-yellow)" : "var(--accent-green)" }}>{activeKeysCount} / {maxKeys}</strong>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Form Buat API Key Baru */}
      <form onSubmit={handleCreateKey} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Label Key (mis: Production App, Mobile Client)"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          disabled={creating || activeKeysCount >= maxKeys}
          className="input-field"
          style={{ flex: 1 }}
        />
        <button
          type="submit"
          disabled={creating || activeKeysCount >= maxKeys}
          className="btn btn-primary"
        >
          <Plus size={15} /> {creating ? "Membuat..." : "Generate Key Baru"}
        </button>
      </form>

      {/* Tabel API Keys */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "20px", color: "var(--text-subtle)", fontSize: "13px" }}>
          Memuat API Keys...
        </div>
      ) : keys.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px", border: "1px dashed var(--border-color)", borderRadius: "8px", color: "var(--text-subtle)" }}>
          Belum ada API Key. Silakan buat key pertama Anda di atas.
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="compact-table">
            <thead>
              <tr>
                <th>Label</th>
                <th>Status</th>
                <th>Tanggal Dibuat</th>
                <th>Terakhir Digunakan</th>
                <th style={{ textAlign: "right" }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {keys.map((k) => (
                <tr key={k.id}>
                  <td>
                    <div style={{ fontWeight: "600", color: "var(--text-main)" }}>{k.label}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-subtle)" }}>ID: #{k.id}</div>
                  </td>
                  <td>
                    {k.is_active ? (
                      <span className="badge badge-active"><CheckCircle2 size={10} /> Aktif</span>
                    ) : (
                      <span className="badge badge-revoked">Nonaktif</span>
                    )}
                  </td>
                  <td style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    {new Date(k.created_at).toLocaleDateString("id-ID", {
                      day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
                    })}
                  </td>
                  <td style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    {k.last_used_at ? (
                      new Date(k.last_used_at).toLocaleDateString("id-ID", {
                        day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
                      })
                    ) : (
                      <span style={{ color: "var(--text-subtle)" }}>Belum pernah</span>
                    )}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {k.is_active && (
                      <button
                        onClick={() => handleRevokeKey(k.id)}
                        className="btn btn-danger"
                        style={{ padding: "4px 8px", fontSize: "12px" }}
                        title="Nonaktifkan Key"
                      >
                        <Trash2 size={13} /> Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Popup: Tampilkan Plaintext API Key Baru */}
      {newKeyData && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--accent-green)", marginBottom: "12px" }}>
              <CheckCircle2 size={24} />
              <h3 style={{ fontSize: "16px", fontWeight: "700" }}>API Key Berhasil Dibuat!</h3>
            </div>

            <div className="alert alert-error" style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <strong>Simpan Key ini sekarang!</strong> Demi keamanan, API key ini hanya ditampilkan <strong>1 kali saja</strong> dan tidak dapat dilihat lagi setelah dialog ini ditutup.
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Plaintext API Key ({newKeyData.label})</label>
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="text"
                  readOnly
                  value={newKeyData.key}
                  className="input-field"
                  style={{
                    flex: 1,
                    fontFamily: "monospace",
                    fontSize: "12px",
                    backgroundColor: "#0d131f",
                    color: "var(--accent-green)",
                    fontWeight: "600"
                  }}
                />
                <button
                  onClick={() => copyToClipboard(newKeyData.key)}
                  className="btn btn-primary"
                  style={{ flexShrink: 0 }}
                >
                  {copied ? <><Check size={14} /> Tersalin!</> : <><Copy size={14} /> Salin</>}
                </button>
              </div>
            </div>

            <div style={{ textAlign: "right", marginTop: "20px" }}>
              <button
                onClick={() => setNewKeyData(null)}
                className="btn btn-secondary"
              >
                Saya Sudah Menyimpan Key
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
