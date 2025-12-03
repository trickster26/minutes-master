// background.js
console.log("GMeet Summarizer: Background service worker loaded.");

// We can use this to handle API calls if we want to avoid CORS issues in content script,
// though Gemini API usually supports CORS if configured or via proxy. 
// For now, we'll keep it simple.

chrome.runtime.onInstalled.addListener(() => {
    console.log("Extension installed.");
});
