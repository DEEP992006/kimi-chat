import { ChatOllama } from "@langchain/ollama"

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

// Create context menu on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "refineMessage",
    title: "✨ Refine message for Eli",
    contexts: ["selection"]
  })
})

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "refineMessage" && info.selectionText) {
    await refineAndNotify(info.selectionText, tab?.id)
  }
})

// Handle messages from content script (keyboard shortcut)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "refineText" && request.text) {
    refineAndNotify(request.text, sender.tab?.id).then(() => {
      sendResponse({ success: true })
    })
    return true // Keep message channel open for async response
  }
})

async function refineAndNotify(text: string, tabId?: number) {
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
      { role: "user", content: text }
    ])

    const refinedText = response.content as string

    // Copy to clipboard
    if (tabId) {
      chrome.tabs.sendMessage(tabId, {
        action: "copyToClipboard",
        text: refinedText
      })
    }

    // Show notification
    chrome.notifications.create({
      type: "basic",
      iconUrl: chrome.runtime.getURL("assets/icon.png"),
      title: "✨ Message Refined!",
      message: refinedText,
      priority: 2
    })
  } catch (error) {
    console.error("Error refining message:", error)
    chrome.notifications.create({
      type: "basic",
      iconUrl: chrome.runtime.getURL("assets/icon.png"),
      title: "❌ Error",
      message: "Failed to refine message. Please try again.",
      priority: 2
    })
  }
}

export {}
