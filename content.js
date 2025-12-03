// content.js - Multi-platform support (Meet, Zoom, Teams)
console.log("Minutes Master: Content script loaded.");

let isRecording = false;
let transcript = [];
let observer = null;
let mainObserver = null;
let platform = null;

// Platform definitions and selectors
const PLATFORMS = {
    MEET: {
        name: 'Google Meet',
        containerSelectors: ['div[jscontroller="D1tHje"]', '.a4cQT', '.kFwPee'],
        speakerSelector: '.TBMuR, .zs7s8d, .jT5e9, .qM75B',
        textSelector: '.iTTPOb, .cn80Ie'
    },
    ZOOM: {
        name: 'Zoom',
        containerSelectors: ['.caption-window-display-text', '.caption-text', '#caption-container'], // Example selectors
        speakerSelector: '.speaker-name',
        textSelector: '.caption-text'
    },
    TEAMS: {
        name: 'Microsoft Teams',
        containerSelectors: ['.ui-chat__message-content', '.fui-Chat', '[data-tid="caption-text"]'], // Example selectors
        speakerSelector: '.ui-chat__message__author',
        textSelector: '.ui-chat__message__content'
    }
};

// Detect platform
function detectPlatform() {
    const host = window.location.hostname;
    if (host.includes('meet.google.com')) return PLATFORMS.MEET;
    if (host.includes('zoom.us')) return PLATFORMS.ZOOM;
    if (host.includes('teams')) return PLATFORMS.TEAMS;
    return null;
}

platform = detectPlatform();
if (platform) {
    console.log(`Minutes Master: Detected platform ${platform.name}`);
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "start") {
        startRecording();
        sendResponse({ status: "started", platform: platform ? platform.name : "Unknown" });
    } else if (request.action === "stop") {
        stopRecording();
        sendResponse({ status: "stopped", transcript: transcript });
    } else if (request.action === "getTranscript") {
        sendResponse({ transcript: transcript });
    } else if (request.action === "checkPlatform") {
        sendResponse({ platform: platform ? platform.name : null });
    }
});

function startRecording() {
    if (isRecording) return;
    isRecording = true;
    transcript = [];
    chrome.storage.local.set({ isRecording: true, transcript: [] });
    console.log(`Minutes Master: Recording started on ${platform ? platform.name : 'Unknown'}.`);

    findCaptionContainer();

    // General body observer to catch dynamic loading
    const targetNode = document.body;
    const config = { childList: true, subtree: true };

    mainObserver = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
            if (!observer) {
                findCaptionContainer();
            }
        }
    });

    mainObserver.observe(targetNode, config);
}

function stopRecording() {
    if (!isRecording) return;
    isRecording = false;
    chrome.storage.local.set({ isRecording: false, transcript });
    if (observer) {
        observer.disconnect();
        observer = null;
    }
    if (mainObserver) {
        mainObserver.disconnect();
        mainObserver = null;
    }
    console.log("Minutes Master: Recording stopped.");
}

function findCaptionContainer() {
    if (!platform) return;

    // Try all selectors for the current platform
    const selectors = platform.containerSelectors.join(', ');
    const possibleContainers = document.querySelectorAll(selectors);

    if (possibleContainers.length > 0) {
        // For Meet, we might find multiple, usually the last one or specific one is active
        // For simplicity, we observe the one that seems most relevant or all
        const container = possibleContainers[0];
        if (observer) return;

        console.log("Minutes Master: Caption container found!", container);
        startObservingContainer(container);
    }
}

function startObservingContainer(container) {
    if (observer) observer.disconnect();

    observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length) {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        extractTextFromNode(node);
                    }
                });
            }
            if (mutation.type === 'characterData') {
                extractTextFromNode(mutation.target.parentElement);
            }
        });
    });

    observer.observe(container, { childList: true, subtree: true, characterData: true });
}

function extractTextFromNode(node) {
    if (!node || !platform) return;

    const element = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    if (!element) return;

    let speaker = "";
    let text = "";

    // Platform-specific extraction logic
    if (platform === PLATFORMS.MEET) {
        const speakerElem = element.querySelector(platform.speakerSelector);
        speaker = speakerElem ? speakerElem.innerText.trim() : "";
        text = element.innerText;

        // Meet specific heuristics (same as before)
        if (!speaker) {
            const ariaLabel = (element.getAttribute('aria-label') || element.closest('[aria-label]')?.getAttribute('aria-label') || "").trim();
            const ariaMatch = ariaLabel.match(/captions\s+from\s+(.+)/i);
            if (ariaMatch) speaker = ariaMatch[1].trim();
        }
    } else if (platform === PLATFORMS.ZOOM) {
        // Zoom specific logic (placeholder - needs real testing)
        // Zoom often puts speaker in a separate span
        const speakerElem = element.querySelector(platform.speakerSelector);
        speaker = speakerElem ? speakerElem.innerText.trim() : "Speaker";
        text = element.innerText;
    } else if (platform === PLATFORMS.TEAMS) {
        // Teams specific logic
        const speakerElem = element.querySelector(platform.speakerSelector);
        speaker = speakerElem ? speakerElem.innerText.trim() : "Speaker";
        text = element.innerText;
    }

    // Common cleanup
    if (!speaker) speaker = "Unknown";
    if (!text || text.trim().length < 2) return;

    // Remove speaker name from text if it's duplicated
    if (speaker !== "Unknown" && text.startsWith(speaker)) {
        text = text.substring(speaker.length).trim();
    }

    // Deduplicate
    const lastEntry = transcript[transcript.length - 1];
    if (lastEntry && lastEntry.text === text) return;
    if (text === speaker) return;

    const time = new Date().toLocaleTimeString();
    const entry = { time, speaker, text };

    console.log("Captured:", entry);
    transcript.push(entry);
    chrome.storage.local.set({ transcript });

    chrome.runtime.sendMessage({ action: "newCaption", entry: entry }, () => {
        if (chrome.runtime.lastError) {
            // Popup closed, ignore
        }
    });
}
