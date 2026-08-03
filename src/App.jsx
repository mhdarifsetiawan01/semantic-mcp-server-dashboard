import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Navbar } from "./components/Navbar";
import { AuthForm } from "./components/AuthForm";
import { ApiKeyManager } from "./components/ApiKeyManager";
import { IntegrationGuide } from "./components/IntegrationGuide";
import { McpTester } from "./components/McpTester";

function DashboardContent() {
  const { user, loading } = useAuth();
  const [selectedApiKey, setSelectedApiKey] = useState("");

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)", fontSize: "14px" }}>
        Memuat status autentikasi...
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <div>
      <ApiKeyManager onSelectKeyForTester={(key) => setSelectedApiKey(key)} />
      <IntegrationGuide selectedApiKey={selectedApiKey} />
      <McpTester selectedApiKey={selectedApiKey} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <DashboardContent />
        </main>
      </div>
    </AuthProvider>
  );
}
