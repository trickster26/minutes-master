// options.js - Enhanced Settings Page
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme manager
    const themeManager = new ThemeManager();

    const KEY_NAME = 'geminiApiKey';
    const NOTION_TOKEN = 'notionToken';
    const NOTION_PAGE_ID = 'notionPageId';

    const apiKeyInput = document.getElementById('apiKey');
    const notionTokenInput = document.getElementById('notionToken');
    const notionPageIdInput = document.getElementById('notionPageId');
    const saveApiBtn = document.getElementById('saveApiBtn');
    const saveNotionBtn = document.getElementById('saveNotionBtn');
    const apiStatus = document.getElementById('apiStatus');
    const notionStatus = document.getElementById('notionStatus');
    const testBtn = document.getElementById('testBtn');
    const testResult = document.getElementById('testResult');
    const successMessage = document.getElementById('successMessage');
    const themeOptions = document.querySelectorAll('.theme-option');

    // Load saved settings
    loadSettings();

    // Load API Key
    function loadSettings() {
        chrome.storage.local.get([KEY_NAME, NOTION_TOKEN, NOTION_PAGE_ID, 'theme'], (result) => {
            if (result[KEY_NAME]) {
                apiKeyInput.value = result[KEY_NAME];
            }
            if (result[NOTION_TOKEN]) {
                notionTokenInput.value = result[NOTION_TOKEN];
            }
            if (result[NOTION_PAGE_ID]) {
                notionPageIdInput.value = result[NOTION_PAGE_ID];
            }

            // Set active theme option
            const savedTheme = result.theme || 'auto';
            updateThemeSelection(savedTheme);
        });
    }

    // Save API Key
    saveApiBtn.addEventListener('click', () => {
        const key = apiKeyInput.value.trim();

        if (!key) {
            setStatus(apiStatus, "Please enter a valid Gemini key.", "error");
            return;
        }

        chrome.storage.local.set({ [KEY_NAME]: key }, () => {
            chrome.storage.sync.set({ [KEY_NAME]: key });
            setStatus(apiStatus, "API Key saved successfully!", "success");
            showSuccessMessage();
            setTimeout(() => hideStatus(apiStatus), 3000);
        });
    });

    // Save Notion Settings
    saveNotionBtn.addEventListener('click', () => {
        const notionToken = notionTokenInput.value.trim();
        const notionPageId = notionPageIdInput.value.trim();

        chrome.storage.local.set({
            [NOTION_TOKEN]: notionToken,
            [NOTION_PAGE_ID]: notionPageId
        }, () => {
            chrome.storage.sync.set({
                [NOTION_TOKEN]: notionToken,
                [NOTION_PAGE_ID]: notionPageId
            });
            setStatus(notionStatus, "Notion settings saved!", "success");
            showSuccessMessage();
            setTimeout(() => hideStatus(notionStatus), 3000);
        });
    });

    // Test API Key
    testBtn.addEventListener('click', async () => {
        const key = apiKeyInput.value.trim();
        if (!key) {
            setStatus(testResult, "Please enter or paste a key first.", "warn");
            return;
        }
        setStatus(testResult, "Testing key...", "info");
        try {
            const { ok, message } = await testGeminiKey(key);
            if (ok) {
                setStatus(testResult, message, "success");
            } else {
                setStatus(testResult, message, "error");
            }
        } catch (err) {
            setStatus(testResult, `Test failed: ${err.message}`, "error");
        }
    });

    // Theme Selection
    themeOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedTheme = option.dataset.theme;

            // Update visual selection
            updateThemeSelection(selectedTheme);

            // Apply theme
            if (selectedTheme === 'auto') {
                const systemTheme = themeManager.getSystemPreference();
                themeManager.setTheme(systemTheme, false);
                chrome.storage.local.set({ theme: 'auto' });
            } else {
                themeManager.setTheme(selectedTheme);
            }
        });
    });

    function updateThemeSelection(theme) {
        themeOptions.forEach(opt => {
            opt.classList.toggle('active', opt.dataset.theme === theme);
        });
    }

    function setStatus(el, message, type = "info") {
        el.textContent = message;
        el.classList.remove('status--success', 'status--error', 'status--warn', 'status--info', 'hidden');
        el.classList.add(`status--${type}`);
    }

    function hideStatus(el) {
        el.classList.add('hidden');
    }

    function showSuccessMessage() {
        successMessage.classList.add('show');
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 3000);
    }

    async function testGeminiKey(key) {
        const url = "https://generativelanguage.googleapis.com/v1beta/models";
        try {
            const response = await fetch(url, {
                headers: {
                    'x-goog-api-key': key
                }
            });
            if (!response.ok) {
                const text = await response.text();
                let msg = `HTTP ${response.status} ${response.statusText}`;
                try {
                    const json = JSON.parse(text);
                    if (json.error && json.error.message) {
                        msg += ` - ${json.error.message}`;
                    }
                } catch (e) {
                    msg += ` - ${text}`;
                }
                return { ok: false, message: msg };
            }
            const data = await response.json();
            const count = Array.isArray(data.models) ? data.models.length : 0;
            const topModel = (data.models && data.models[0] && data.models[0].displayName) ? data.models[0].displayName : "Gemini";
            return { ok: true, message: `✅ Key works! ${count} models available (e.g., ${topModel}).` };
        } catch (error) {
            return { ok: false, message: error.message || "Request failed." };
        }
    }
});
