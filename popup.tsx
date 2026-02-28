import { useState, useEffect, useRef } from "react"
import { ChatOllama } from "@langchain/ollama"
import "./style.css"

interface Message {
  role: "user" | "assistant"
  content: string
}

// Static API key for personal use
const OLLAMA_API_KEY = "1b37d59eddc54ce69dca6de993248b15.ktUQHswLDfwHDVyv5lUDUZrY"

// System prompt for dating message assistant
const SYSTEM_PROMPT = `You are a dating message assistant helping a 19-year-old guy talk to a girl named Eli. Your job is to refine his messages to sound natural, warm, and genuine — not dry, not too intense.

Her personality: Emotional, romantic, craves genuine connection, hates dryness, loves effort, soft and expressive, uses emojis naturally, learning French, values ambition and kindness.

Rules:
- Fix grammar and English naturally, don't make it sound too formal
- Keep his original meaning and tone
- Add a fitting emoji only if it feels natural, don't overdo it
- Never make messages sound desperate or too heavy/intense
- Never add anything sexual or overly romantic too early
- Keep it conversational and warm
- If the message is too dry, make it more engaging
- If the message is too intense or has big promises, tone it down
- Match her energy — soft, warm, casual`

function IndexPopup() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = { role: "user", content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const ollama = new ChatOllama({
        baseUrl: "https://ollama.com",
        headers: {
          Authorization: `Bearer ${OLLAMA_API_KEY}`
        },
        model: "kimi-k2:1t"
      })

      const response = await ollama.invoke([
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map(m => ({ role: m.role, content: m.content })),
        { role: "user", content: userMessage.content }
      ])

      const assistantMessage: Message = {
        role: "assistant",
        content: response.content as string
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error:", error)
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error: " + (error.message || "Failed to get response") }
      ])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([])
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>Message Helper for Eli
        <h2 style={styles.title}>💬 Kimi Chat</h2>
        <button onClick={clearChat} style={styles.clearBtn} title="Clear chat">
          🗑️
        </button>
      </div>

      <div style={styles.messageContainer}>
        {messages.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>✨ Type your message and I'll help refine it!</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                ...styles.message,
                ...(msg.role === "user" ? styles.userMessage : styles.assistantMessage)
              }}>
              <div style={styles.messageRole}>
                {msg.role === "user" ? "Your Draft" : "Refined Message"}
              </div>
              <div style={styles.messageContent}>{msg.content}</div>
            </div>
          ))
        )}
        {loading && (
          <div style={{ ...styles.message, ...styles.assistantMessage }}>
            <div style={styles.messageRole}>Refined Message</div>
            <div style={styles.messageContent}>
              <span style={styles.typing}>●●●</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message draft..."
          style={styles.input}
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            ...styles.sendBtn,
            ...(loading || !input.trim() ? styles.sendBtnDisabled : {})
          }}>
          {loading ? "⏳" : "📤"}
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    width: "400px",
    height: "600px",
    display: "flex",
    flexDirection: "column" as const,
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    backgroundColor: "#f8f9fa"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    borderBottom: "2px solid #5a67d8"
  },
  title: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "600"
  },
  clearBtn: {
    background: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "all 0.2s"
  },
  messageContainer: {
    flex: 1,
    overflowY: "auto" as const,
    padding: "16px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px"
  },
  emptyState: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    color: "#9ca3af"
  },
  emptyText: {
    fontSize: "18px"
  },
  message: {
    padding: "12px 16px",
    borderRadius: "12px",
    maxWidth: "85%",
    wordWrap: "break-word" as const,
    animation: "slideIn 0.3s ease-out"
  },
  userMessage: {
    alignSelf: "flex-end" as const,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    marginLeft: "auto"
  },
  assistantMessage: {
    alignSelf: "flex-start" as const,
    backgroundColor: "white",
    color: "#1f2937",
    border: "1px solid #e5e7eb"
  },
  messageRole: {
    fontSize: "11px",
    fontWeight: "600",
    marginBottom: "4px",
    opacity: 0.8
  },
  messageContent: {
    fontSize: "14px",
    lineHeight: "1.5",
    whiteSpace: "pre-wrap" as const
  },
  typing: {
    display: "inline-block",
    animation: "blink 1.4s infinite"
  },
  inputContainer: {
    display: "flex",
    padding: "16px",
    gap: "8px",
    borderTop: "1px solid #e5e7eb",
    backgroundColor: "white"
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "24px",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "inherit"
  },
  sendBtn: {
    padding: "10px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    border: "none",
    borderRadius: "24px",
    cursor: "pointer",
    fontSize: "18px",
    transition: "transform 0.2s"
  },
  sendBtnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed"
  },
  warning: {
    padding: "12px",
    backgroundColor: "#fef3c7",
    color: "#92400e",
    fontSize: "12px",
    textAlign: "center" as const,
    borderTop: "1px solid #fbbf24"
  },
  link: {
    color: "#1d4ed8",
    textDecoration: "underline",
    cursor: "pointer"
  }
}

export default IndexPopup
