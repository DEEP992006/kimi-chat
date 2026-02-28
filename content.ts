// Listen for keyboard shortcut (just K key)
document.addEventListener("keydown", (event) => {
  if (event.key === "k" || event.key === "K") {
    // Don't trigger if user is typing in an input field
    const activeElement = document.activeElement as HTMLElement
    const isTyping = activeElement && (
      activeElement.tagName === "TEXTAREA" || 
      activeElement.tagName === "INPUT" ||
      activeElement.isContentEditable
    )
    
    // Only trigger if not actively typing (or if text is selected)
    if (!isTyping || window.getSelection()?.toString().trim()) {
      event.preventDefault()
      
      const selectedText = window.getSelection()?.toString().trim()
      
      if (selectedText) {
        // Send selected text to background for refinement
        chrome.runtime.sendMessage({
          action: "refineText",
          text: selectedText
        })
      } else {
        // Show a brief notification if no text is selected
        showToast("⚠️ Please select some text first")
      }
    }
  }
})

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "copyToClipboard" && request.text) {
    // Copy refined message to clipboard
    navigator.clipboard.writeText(request.text).then(() => {
      showToast("✅ Copied to clipboard!")
    }).catch(() => {
      showToast("✨ Check notification for refined message")
    })
  }
})

// Show a toast notification on the page
function showToast(message: string) {
  const existingToast = document.getElementById("kimi-chat-toast")
  if (existingToast) {
    existingToast.remove()
  }

  const toast = document.createElement("div")
  toast.id = "kimi-chat-toast"
  toast.textContent = message
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 16px 24px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    z-index: 999999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    font-weight: 500;
    animation: slideIn 0.3s ease-out;
  `

  // Add animation keyframes
  if (!document.getElementById("kimi-chat-styles")) {
    const style = document.createElement("style")
    style.id = "kimi-chat-styles"
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)
  }

  document.body.appendChild(toast)

  // Auto remove after 1 second
  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease-out"
    setTimeout(() => toast.remove(), 300)
  }, 1000)
}

export {}
