import React, { useState } from "react";
import { mcpApi } from "../services/api";
import { Terminal, Play, Code, CheckCircle, AlertCircle } from "lucide-react";

export function McpTester({ selectedApiKey }) {
  const [apiKey, setApiKey] = useState(selectedApiKey || "");
  const [toolName, setToolName] = useState("list_wuzzpay_docs");
  const [version, setVersion] = useState(1);
  const [slug, setSlug] = useState("introduction");
  const [query, setQuery] = useState("payment");
  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  // Sync selected API key jika dipassing dari parent
  React.useEffect(() => {
    if (selectedApiKey) setApiKey(selectedApiKey);
  }, [selectedApiKey]);

  const handleTest = async (e) => {
    e.preventDefault();
    if (!apiKey) {
      alert("Masukkan API Key terlebih dahulu.");
      return;
    }

    setLoading(true);
    setResponse(null);

    let args = { version: Number(version) };
    if (toolName === "list_wuzzpay_docs" && category) {
      args.category = category;
    } else if (toolName === "get_wuzzpay_doc") {
      args.slug = slug;
    } else if (toolName === "search_wuzzpay_docs") {
      args.query = query;
    }

    try {
      const res = await mcpApi.callTool(apiKey, toolName, args);
      setResponse(res);
    } catch (err) {
      setResponse({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <Terminal size={18} style={{ color: "var(--accent-green)" }} />
          MCP Tool Tester / Explorer
        </div>
        <span style={{ fontSize: "11px", color: "var(--text-subtle)" }}>
          Endpoint: POST /mcp
        </span>
      </div>

      <form onSubmit={handleTest} style={{ display: "grid", gap: "12px", marginBottom: "16px" }}>
        <div className="input-group" style={{ marginBottom: 0 }}>
          <label className="input-label">x-api-key</label>
          <input
            type="text"
            required
            placeholder="mcp_live_xxxxxxxx..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="input-field"
            style={{ fontFamily: "monospace", fontSize: "12px" }}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Pilih Tool</label>
            <select
              value={toolName}
              onChange={(e) => setToolName(e.target.value)}
              className="input-field"
            >
              <option value="list_wuzzpay_docs">list_wuzzpay_docs</option>
              <option value="get_wuzzpay_doc">get_wuzzpay_doc</option>
              <option value="search_wuzzpay_docs">search_wuzzpay_docs</option>
            </select>
          </div>

          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Doc Version</label>
            <input
              type="number"
              min={1}
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        {/* Dynamic arguments form based on toolName */}
        {toolName === "list_wuzzpay_docs" && (
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Filter Category (Opsional)</label>
            <input
              type="text"
              placeholder="misal: overview, getting_started, endpoints"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field"
            />
          </div>
        )}

        {toolName === "get_wuzzpay_doc" && (
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Slug Document</label>
            <select
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="input-field"
            >
              <option value="introduction">introduction</option>
              <option value="get-started">get-started</option>
              <option value="usage-flow">usage-flow</option>
              <option value="base-url">base-url</option>
              <option value="authentication">authentication</option>
              <option value="endpoint-charge">endpoint-charge</option>
              <option value="endpoint-static-va">endpoint-static-va</option>
              <option value="endpoint-list-transactions">endpoint-list-transactions</option>
              <option value="endpoint-get-transaction">endpoint-get-transaction</option>
              <option value="endpoint-mark-paid">endpoint-mark-paid</option>
              <option value="bank-list">bank-list</option>
              <option value="support">support</option>
            </select>
          </div>
        )}

        {toolName === "search_wuzzpay_docs" && (
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Kata Kunci Search</label>
            <input
              type="text"
              placeholder="misal: payment, qris, virtual account"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input-field"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary"
          style={{ backgroundColor: "var(--accent-green)", marginTop: "4px" }}
        >
          <Play size={14} /> {loading ? "Mengeksekusi MCP..." : "Jalankan MCP Request"}
        </button>
      </form>

      {/* Output Response Window */}
      {response && (
        <div style={{ marginTop: "16px" }}>
          <div style={{ fontSize: "12px", fontWeight: "600", color: "var(--text-muted)", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
            <Code size={14} /> Response JSON-RPC:
          </div>
          <pre style={{
            backgroundColor: "#080b11",
            border: "1px solid var(--border-color)",
            borderRadius: "6px",
            padding: "12px",
            fontSize: "12px",
            color: "#6ee7b7",
            fontFamily: "monospace",
            maxHeight: "350px",
            overflow: "auto",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all"
          }}>
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
