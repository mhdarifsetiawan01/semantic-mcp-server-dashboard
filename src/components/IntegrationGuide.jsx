import React, { useState } from "react";
import { BookOpen, Copy, Check, Terminal, Cpu, MessageSquare, Code2, ListOrdered } from "lucide-react";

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

  const guides = {
    antigravity: {
      title: "Antigravity IDE & Cursor",
      icon: Cpu,
      steps: [
        "Buka Antigravity IDE atau Cursor di komputer Anda.",
        "Buka Settings -> pilih tab 'MCP' atau 'MCP Servers' di panel navigasi.",
        "Klik tombol '+ Add New MCP Server'.",
        "Isi Server Name dengan 'wuzzpay-docs' dan Type pilih 'SSE' atau 'HTTP'.",
        "Isi Server URL dengan: https://mcp-dummy-server.fly.dev/mcp",
        "Tambahkan Custom Header: Name = 'x-api-key', Value = API Key Anda di atas.",
        "Atau sebagai alternatif cepat, buka/buat file '.cursor/mcp.json' di project folder Anda dan tempel kode berikut:"
      ],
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
      steps: [
        "Buka aplikasi Claude Desktop di komputer Anda.",
        "Buka menu Settings -> pilih tab 'Developer'.",
        "Klik 'Edit Config' untuk membuka file 'claude_desktop_config.json'. Lokasi file:",
        "  • Windows: %APPDATA%\\Claude\\claude_desktop_config.json",
        "  • Mac: ~/Library/Application Support/Claude/claude_desktop_config.json",
        "  • Linux: ~/.config/Claude/claude_desktop_config.json",
        "Tempelkan konfigurasi JSON berikut ke dalam file tersebut dan simpan:",
        "Restart aplikasi Claude Desktop. Ikon palu (tools 🔨) akan otomatis muncul di sudut kanan bawah chat."
      ],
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
      title: "ChatGPT Custom GPTs / Actions",
      icon: MessageSquare,
      steps: [
        "Buka https://chatgpt.com dan pastikan Anda login dengan akun Plus/Team/Enterprise.",
        "Klik menu 'Explore GPTs' di bilah kiri, lalu klik tombol '+ Create' di pojok kanan atas.",
        "Pilih tab 'Configure', beri Nama & Deskripsi GPT (misal: 'WuzzPay AI Assistant').",
        "Scroll ke bagian paling bawah dan klik tombol 'Create New Action'.",
        "Di bagian Authentication, pilih Authentication Type = 'API Key' -> Auth Type = 'Custom' -> Header Name = 'x-api-key' -> Masukkan API Key Anda.",
        "Di bagian Schema, Anda dapat memanggil endpoint HTTP POST ke: https://mcp-dummy-server.fly.dev/mcp",
        "Format payload JSON-RPC yang dikirimkan oleh Action adalah sebagai berikut:"
      ],
      code: `Base URL: https://mcp-dummy-server.fly.dev
Endpoint: POST /mcp

Header Wajib:
  Content-Type: application/json
  Accept: application/json, text/event-stream
  x-api-key: ${apiKeyPlaceholder}

Contoh JSON-RPC Body Request:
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
      title: "cURL & Custom Terminal Request",
      icon: Code2,
      steps: [
        "Buka aplikasi Terminal (Linux/Mac) atau Command Prompt / PowerShell (Windows).",
        "Copy perintah cURL di bawah ini (API Key Anda akan otomatis terisi).",
        "Paste perintah tersebut ke dalam Terminal lalu tekan Enter.",
        "Server akan merespon dengan payload data JSON-RPC terstruktur."
      ],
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

  const currentGuide = guides[activeTab];

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <BookOpen size={18} style={{ color: "var(--accent-blue)" }} />
          Panduan Langkah demi Langkah (Step-by-Step AI Integration)
        </div>
        <span style={{ fontSize: "11px", color: "var(--text-subtle)" }}>
          Integrasikan API Key ke AI Client favorit Anda
        </span>
      </div>

      {/* Tabs Navigation */}
      <div style={{
        display: "flex",
        gap: "8px",
        overflowX: "auto",
        marginBottom: "16px",
        borderBottom: "1px solid var(--border-color)",
        paddingBottom: "8px"
      }}>
        {Object.keys(guides).map((key) => {
          const item = guides[key];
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

      {/* Active Step-by-Step Content */}
      {currentGuide && (
        <div>
          <div style={{
            fontSize: "13px",
            fontWeight: "600",
            color: "var(--text-main)",
            marginBottom: "10px",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }}>
            <ListOrdered size={16} style={{ color: "var(--accent-blue)" }} />
            Langkah-Langkah Integrasi untuk {currentGuide.title}:
          </div>

          <ol style={{
            paddingLeft: "20px",
            fontSize: "12.5px",
            color: "var(--text-muted)",
            marginBottom: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "6px"
          }}>
            {currentGuide.steps.map((step, idx) => (
              <li key={idx} style={{ lineHeight: "1.5" }}>
                {step}
              </li>
            ))}
          </ol>

          {/* Code Snippet Box */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => handleCopy(currentGuide.code, activeTab)}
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
              {currentGuide.code}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
