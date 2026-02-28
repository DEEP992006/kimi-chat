import { useState, useEffect } from "react"
import { Storage } from "@plasmohq/storage"
import "./style.css"

function OptionsIndex() {
  const [apiKey, setApiKey] = useState("")
  const [saved, setSaved] = useState(false)
  const storage = new Storage()

  useEffect(() => {
    // Load existing API key
    storage.get("ollama_api_key").then((key) => {
      if (key) setApiKey(key)
    })
  }, [])

  const saveApiKey = async () => {
    await storage.set("ollama_api_key", apiKey)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>⚙️ Kimi Chat Settings</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.section}>
          <label style={styles.label}>🔑 Ollama API Key</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your Ollama API key"
            style={styles.input}
          />
          <p style={styles.hint}>
            Get your API key from{" "}
            <a
              href="https://ollama.com"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}>
              ollama.com
            </a>
          </p>
        </div>

        <button
          onClick={saveApiKey}
          style={{
            ...styles.saveBtn,
            ...(saved ? styles.savedBtn : {})
          }}>
          {saved ? "✅ Saved!" : "💾 Save Settings"}
        </button>

        <div style={styles.info}>
          <h3 style={styles.infoTitle}>ℹ️ About</h3>
          <p style={styles.infoText}>
            This extension uses the Ollama API with the Kimi-k2:1t model to provide
            AI-powered chat capabilities directly in your browser.
          </p>
          <p style={styles.infoText}>
            <strong>Model:</strong> kimi-k2:1t<br />
            <strong>Base URL:</strong> https://ollama.com
          </p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f8f9fa",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  },
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "32px",
    color: "white",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  title: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "600"
  },
  content: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "0 20px"
  },
  section: {
    backgroundColor: "white",
    padding: "24px",
    borderRadius: "12px",
    marginBottom: "24px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  },
  label: {
    display: "block",
    fontSize: "16px",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "12px"
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box" as const,
    fontFamily: "inherit"
  },
  hint: {
    marginTop: "8px",
    fontSize: "13px",
    color: "#6b7280"
  },
  link: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "500"
  },
  saveBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s, opacity 0.2s",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)"
  },
  savedBtn: {
    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)"
  },
  info: {
    marginTop: "32px",
    padding: "20px",
    backgroundColor: "#eff6ff",
    borderRadius: "8px",
    border: "1px solid #bfdbfe"
  },
  infoTitle: {
    margin: "0 0 12px 0",
    fontSize: "18px",
    color: "#1e40af"
  },
  infoText: {
    margin: "8px 0",
    fontSize: "14px",
    color: "#1e40af",
    lineHeight: "1.6"
  }
}

export default OptionsIndex