// theme-manager.js - Dark/Light Mode Theme Management

class ThemeManager {
    constructor() {
        this.currentTheme = 'light';
        this.init();
    }

    init() {
        // Load saved theme preference
        chrome.storage.local.get(['theme'], (result) => {
            const savedTheme = result.theme || this.getSystemPreference();
            this.setTheme(savedTheme, false);
        });

        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                chrome.storage.local.get(['theme'], (result) => {
                    // Only auto-switch if user hasn't set a preference
                    if (!result.theme) {
                        this.setTheme(e.matches ? 'dark' : 'light', false);
                    }
                });
            });
        }
    }

    getSystemPreference() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    setTheme(theme, save = true) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);

        // Update toggle button icon if it exists
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
            themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
        }

        // Save preference if requested
        if (save) {
            chrome.storage.local.set({ theme });
        }

        // Dispatch event for other scripts to listen
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    toggle() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    getCurrentTheme() {
        return this.currentTheme;
    }
}

// Export for use in other scripts
window.ThemeManager = ThemeManager;
