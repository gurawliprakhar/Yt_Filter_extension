

---

# YouTube Channel Filter (Chrome Extension)

A Chrome extension that **shows only videos from your selected channels** on YouTube — across the Home feed, Search results, and Recommended sidebar.
Stay focused, watch only what you care about, and skip irrelevant content.

![Demo GIF placeholder](./assets/demo.gif)

> Built in public alongside a full YouTube playlist series.

---

## ✨ Features

* **Whitelist channels** — only videos from these channels will appear.
* **Live filtering** — works even during infinite scrolling with `MutationObserver`.
* **Works on Home, Search, and Sidebar**.
* **Export / Import** your whitelist as JSON.
* **Privacy-first** — no servers, no tracking; data is stored locally using `chrome.storage.local`.

---

## 🧠 How It Works (MV3 Overview)

```
Popup (UI)
  ↓ saves whitelist in chrome.storage.local
Storage
  ↑                        ↓
content.js (on YouTube) — removes all videos not matching whitelist
```

* **Popup** (`popup.html`, `popup.js`) — lets you add/remove channels, manage list, export/import data.
* **Content script** (`content.js`) — checks the whitelist and keeps only matching videos in the DOM.
* **Manifest V3** (`manifest.json`) — defines permissions, scripts, and matches for YouTube pages.

---

## 📁 Project Structure

```
youtube-channel-filter/
├─ assets/
│  ├─ icon16.png
│  ├─ icon48.png
│  ├─ icon128.png
│  └─ demo.gif
├─ popup/
│  ├─ popup.html
│  ├─ popup.js
│  └─ style.css
├─ content/
│  └─ content.js
├─ manifest.json
└─ README.md
```

---

## ⚙️ Manifest (MV3 Example)

```json
{
  "manifest_version": 3,
  "name": "YouTube Channel Filter",
  "version": "1.0.0",
  "description": "Show only videos from whitelisted channels on YouTube.",
  "icons": {
    "16": "assets/icon16.png",
    "48": "assets/icon48.png",
    "128": "assets/icon128.png"
  },
  "action": {
    "default_title": "YouTube Channel Filter",
    "default_popup": "popup/popup.html"
  },
  "permissions": ["storage"],
  "host_permissions": [
    "https://www.youtube.com/*",
    "https://m.youtube.com/*"
  ],
  "content_scripts": [
    {
      "matches": ["https://www.youtube.com/*", "https://m.youtube.com/*"],
      "js": ["content/content.js"],
      "run_at": "document_idle"
    }
  ]
}
```

---

## 🚀 Getting Started

1. **Clone the repo**

   ```bash
   git clone https://github.com/<your-username>/youtube-channel-filter.git
   cd youtube-channel-filter
   ```

2. **Load the extension in Chrome**

   * Open `chrome://extensions/`
   * Enable **Developer mode** (top right)
   * Click **Load unpacked**
   * Select the project folder

3. **Pin the extension**

   * Click the puzzle icon → Pin **YouTube Channel Filter**

---

## 🖱️ Usage

1. Open YouTube in your browser.
2. Click the extension icon to open the **Popup**.
3. Enter a **Channel Name or ID** → click **Add Channel**.
4. Only videos from your saved channels will remain visible — others will be removed from view.

---

## 📦 Packaging

* Zip the folder (excluding `.git` and `node_modules`).
* Upload to Chrome Web Store via your Developer Dashboard.

---

## 📜 License

MIT License — free to use, modify, and share.

---

If you want, I can also make you a **professional-looking demo GIF** and add a **resume-ready project summary** section at the end of the README so recruiters can instantly understand your work.
Do you want me to prepare that next?
