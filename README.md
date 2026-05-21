# Angel One Trading Suggestion AI Extension

A lightweight, robust browser extension engineered to integrate directly with Angel One demat account web interfaces. It monitors pricing ticks in real-time, extracts technical DOM structures, and yields algorithmic trading recommendations.

## 🚀 Key Features

* **Real-time DOM Extraction:** Intercepts real-time portfolio tickers, equity stats, and trade values from Angel One's dashboard.
* **WebSocket Streams:** Hooks into live order-book feeds to parse sudden volatility shifts.
* **Algorithmic Technical Indicators:** Computes basic trend indexes and applies trading models to suggest instant buy/sell indicators.
* **Secure Native Sandbox:** Operates isolated within Chrome's API sandbox to maintain demat credentials security.

## 🛠️ Technology Stack

* **Core APIs:** Chrome Extension API (Manifest V3)
* **Logic:** Vanilla JavaScript (ES6+), WebSockets
* **Styling:** CSS3 Flexbox / Grid

## 🔧 How to Install

1. Clone this repository locally:
   ```bash
   git clone https://github.com/proxy283/AngelOne-Trading-AI.git
   ```
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Toggle the **Developer Mode** slider in the top right corner.
4. Click on **Load unpacked** in the top left corner.
5. Select the `extension/` folder inside this cloned directory.
6. Open your Angel One trading platform to see the suggestion sidebar activate.
