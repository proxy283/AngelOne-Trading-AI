// Content Script to Scrape DOM Tickers on Angel One
console.log("Angel One Trading AI DOM Scanner Activated.");

function scanLiveTickers() {
  // Select standard pricing indicators inside Angel One dashboard
  const tickerElement = document.querySelector('.ticker-symbol');
  const priceElement = document.querySelector('.live-ltp');

  if (tickerElement && priceElement) {
    const ticker = tickerElement.textContent.trim();
    const price = parseFloat(priceElement.textContent.replace(/,/g, '').trim());

    // Dispatch payload to background.js
    chrome.runtime.sendMessage({
      type: 'TICKER_CAPTURE',
      payload: { ticker, price }
    }, (response) => {
      if (response && response.action) {
        console.log(`FinAI Trade Indicator: ${response.action}`);
        // Visual indicator injection logic can go here
      }
    });
  }
}

// Poll every 3 seconds for active price ticks
setInterval(scanLiveTickers, 3000);
