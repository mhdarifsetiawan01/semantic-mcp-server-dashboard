const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://mcp-dummy-server.fly.dev";

/**
 * Helper untuk melakukan HTTP Request dengan penanganan Token JWT & Cors Credentials.
 */
async function request(endpoint, options = {}) {
  const token = localStorage.getItem("mcp_dashboard_token");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token && !headers["Authorization"]) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: "include",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.error || data.message || `Request gagal (${response.status})`;
    throw new Error(errorMsg);
  }

  return data;
}

export const authApi = {
  async register(name, email, password) {
    const res = await request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    if (res.data?.token) {
      localStorage.setItem("mcp_dashboard_token", res.data.token);
    }
    return res;
  },

  async login(email, password) {
    const res = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (res.data?.token) {
      localStorage.setItem("mcp_dashboard_token", res.data.token);
    }
    return res;
  },

  async logout() {
    try {
      await request("/auth/logout", { method: "POST" });
    } finally {
      localStorage.removeItem("mcp_dashboard_token");
    }
  },

  async getMe() {
    return request("/auth/me");
  },
};

export const apiKeysApi = {
  async list() {
    return request("/api-keys");
  },

  async create(label) {
    return request("/api-keys", {
      method: "POST",
      body: JSON.stringify({ label }),
    });
  },

  async revoke(id) {
    return request(`/api-keys/${id}`, {
      method: "DELETE",
    });
  },
};

export const mcpApi = {
  async callTool(apiKey, toolName, args = {}) {
    const res = await fetch(`${API_BASE_URL}/mcp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: {
          name: toolName,
          arguments: args,
        },
      }),
    });

    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch {
      return { raw: text };
    }
  },
};
