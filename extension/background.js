// Extension Service Worker Listener
chrome.runtime.onInstalled.addListener(() => {
  console.log("Angel One Trading Suggestion AI Service Worker Registered Successfully.");
});

// Message listener for active content scripts scraping tickers
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'TICKER_CAPTURE') {
    const { ticker, price } = message.payload;
    console.log(`Captured Live Price for ${ticker}: $${price}`);
    
    // Simulate trade recommendation logic
    let action = 'HOLD';
    if (price < 150) {
      action = 'STRONG BUY';
    } else if (price > 1000) {
      action = 'PROFIT BOOKING ALERT';
    }
    
    sendResponse({ status: 'PROCESSED', action: action });
  }
  return true;
});
