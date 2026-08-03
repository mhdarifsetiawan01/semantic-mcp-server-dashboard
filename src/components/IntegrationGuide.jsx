import React, { useState } from "react";
import { BookOpen, Copy, Check, Terminal, Cpu, MessageSquare, Code2 } from "lucide-react";

export function IntegrationGuide({ selectedApiKey }) {
  const [activeTab, setActiveTab] = useState("antigravity");
  const [copiedIndex, setCopiedIndex] = useState(null);

  const apiKeyPlaceholder = selectedApiKey || "mcp_live_YOUR_API_KEY";
  const mcpEndpointUrl = "https://mcp-dummy-server.fly.dev/mcp";

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const snippets = {
    antigravity: {
      title: "Antigravity IDE & Cursor",
      icon: Cpu,
      description: "Tambahkan konfigurasi berikut ke file `.cursor/mcp.json` atau settings MCP di IDE:",
      code: `{
  "mcpServers": {
    "wuzzpay-docs": {
      "url": "${mcpEndpointUrl}",
      "headers": {
        "x-api-key": "${apiKeyPlaceholder}"
      }
    }
  }
}`,
    },
    claude: {
      title: "Claude Desktop & Claude Code",
      icon: Terminal,
      description: "Tambahkan ke file `claude_desktop_config.json` (lokasi: `~/.config/Claude/claude_desktop_config.json`):",
      code: `{
  "mcpServers": {
    "wuzzpay-docs": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-fetch",
        "${mcpEndpointUrl}"
      ],
      "env": {
        "HTTP_HEADER_X_API_KEY": "${apiKeyPlaceholder}"
      }
    }
  }
}`,
    },
    chatgpt: {
      title: "ChatGPT Custom GPTs / HTTP Actions",
      icon: MessageSquare,
      description: "Gunakan konfigurasi HTTP Action pada Custom GPTs atau Plugin ChatGPT:",
      code: `Base URL: https://mcp-dummy-server.fly.dev
Endpoint: POST /mcp

Header Wajib:
- Content-Type: application/json
- Accept: application/json, text/event-stream
- x-api-key: ${apiKeyPlaceholder}

JSON-RPC Request Body (Contoh List Dokumentasi):
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_wuzzpay_docs",
    "arguments": { "version": 1 }
  }
}`,
    },
    curl: {
      title: "cURL & Custom Script (Node.js / Python)",
      icon: Code2,
      description: "Contoh request HTTP cURL dari terminal atau backend internal Anda:",
      code: `curl -X POST ${mcpEndpointUrl} \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -H "x-api-key: ${apiKeyPlaceholder}" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "list_wuzzpay_docs",
      "arguments": { "version": 1 }
    }
  }'`,
    },
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <BookOpen size={18} style={{ color: "var(--accent-blue)" }} />
          Panduan Integrasi AI (Integration Guide)
        </div>
        <span style={{ fontSize: "11px", color: "var(--text-subtle)" }}>
          Gunakan API Key Anda di berbagai platform AI Client
        </span>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex",
        gap: "8px",
        overflowX: "auto",
        marginBottom: "16px",
        borderBottom: "1px solid var(--border-color)",
        paddingBottom: "8px"
      }}>
        {Object.keys(snippets).map((key) => {
          const item = snippets[key];
          const IconComp = item.icon;
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "12px",
                fontWeight: "600",
                backgroundColor: isActive ? "rgba(59, 130, 246, 0.15)" : "transparent",
                color: isActive ? "var(--accent-blue)" : "var(--text-muted)",
                border: isActive ? "1px solid rgba(59, 130, 246, 0.3)" : "1px solid transparent",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease"
              }}
            >
              <IconComp size={14} /> {item.title}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      {snippets[activeTab] && (
        <div>
          <p style={{ fontSize: "12.5px", color: "var(--text-muted)", marginBottom: "10px" }}>
            {snippets[activeTab].description}
          </p>

          <div style={{ position: "relative" }}>
            <button
              onClick={() => handleCopy(snippets[activeTab].code, activeTab)}
              className="btn btn-secondary"
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                padding: "4px 8px",
                fontSize: "11px",
                zIndex: 2
              }}
            >
              {copiedIndex === activeTab ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy Code</>}
            </button>

            <pre style={{
              backgroundColor: "#080b11",
              border: "1px solid var(--border-color)",
              borderRadius: "6px",
              padding: "14px",
              fontSize: "12px",
              color: "#93c5fd",
              fontFamily: "monospace",
              maxHeight: "320px",
              overflow: "auto",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all"
            }}>
              {snippets[activeTab].code}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
