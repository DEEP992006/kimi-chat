# Kimi Chat - Message Refiner for Eli 💬

A smart browser extension that helps you craft perfect messages for Eli. Refine your messages to be natural, warm, and genuine.

## Features

✨ **Multiple Ways to Refine Messages:**
1. **Extension Popup** - Click the extension icon and type your message
2. **Right-Click Menu** - Select text on any webpage, right-click → "✨ Refine message for Eli"
3. **Keyboard Shortcut** - Select text and press `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)

🎯 **Smart Refinement:**
- Fixes grammar naturally
- Adds emojis when appropriate
- Keeps messages warm and genuine
- Avoids being too dry or too intense
- Matches Eli's soft, romantic energy

## Getting Started

First, run the development server:

```bash
pnpm dev
# or
npm run dev
```

Open your browser and load the appropriate development build. For example, if you are developing for the chrome browser, using manifest v3, use: `build/chrome-mv3-dev`.

## How to Use

### Method 1: Extension Popup
1. Click the extension icon in your browser toolbar
2. Type your message draft
3. Press Enter or click send
4. Get your refined message instantly

### Method 2: Right-Click Menu
1. On any webpage, type or select the text you want to refine
2. Right-click and select "✨ Refine message for Eli"
3. The refined message will be copied to your clipboard
4. A notification will show the refined version

### Method 3: Keyboard Shortcut
1. Select any text on a webpage
2. Press `K` key
3. The refined message will be copied to your clipboard
4. A brief notification will confirm the action

## Development

You can start editing the popup by modifying `popup.tsx`. It should auto-update as you make changes. To add an options page, simply add a `options.tsx` file to the root of the project, with a react component default exported. Likewise to add a content page, add a `content.ts` file to the root of the project, importing some module and do some logic, then reload the extension on your browser.

For further guidance, [visit our Documentation](https://docs.plasmo.com/)

## Making production build

Run the following:

```bash
pnpm build
# or
npm run build
```

This should create a production bundle for your extension, ready to be zipped and published to the stores.

## Submit to the webstores

The easiest way to deploy your Plasmo extension is to use the built-in [bpp](https://bpp.browser.market) GitHub action. Prior to using this action however, make sure to build your extension and upload the first version to the store to establish the basic credentials. Then, simply follow [this setup instruction](https://docs.plasmo.com/framework/workflows/submit) and you should be on your way for automated submission!
