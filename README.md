# Minutes Master

<div align="center">

**Transform Google Meet meetings into AI-powered meeting minutes with modern UI, dark mode, and multiple export formats.**

[![Chrome Web Store](https://img.shields.io/badge/Chrome-Web%20Store-blue)](https://chrome.google.com/webstore)
[![Version](https://img.shields.io/badge/version-2.0-green)](https://github.com/yourusername/gmeet-summarizer)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Privacy](#-privacy) • [Contributing](#-contributing)

</div>

---

## 📝 Overview

Minutes Master is a premium Chrome extension that automatically captures Google Meet captions and generates professional AI-powered meeting minutes using Google's Gemini. Never miss important meeting details again!

## ✨ Features

### 🤖 AI-Powered Summaries
- **5 Professional Templates**: Meeting Minutes, Action Items, Brief Summary, Detailed Notes, Daily Standup
- **Powered by Gemini AI**: Leverages Google's latest AI technology
- **Smart Extraction**: Automatically identifies key points and action items
- **Template Selection**: Choose the right format for each meeting

### 🎨 Modern UI/UX
- **Premium Design**: Beautiful gradient header, glassmorphism effects, smooth animations
- **Full Dark Mode**: Easy on the eyes with automatic system preference detection
- **Statistics Dashboard**: Track meetings recorded and time saved
- **Responsive Layout**: Optimized for all screen sizes

### 📤 Export Options
- **Multiple Formats**: Text (.txt), Markdown (.md), PDF, JSON
- **Email Integration**: Share summaries via email
- **Notion Integration**: Send directly to your Notion workspace
- **One-Click Downloads**: Export with metadata included

### 📊 Analytics & History
- **Meeting Statistics**: Total meetings, time saved
- **History Management**: Last 5 summaries with quick copy
- **Smart Tracking**: Duration calculation and speaker identification

## 🚀 Installation

### From Source (Development)

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/gmeet-summarizer.git
   cd gmeet-summarizer
   ```

2. **Load in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (top right toggle)
   - Click "Load unpacked"
   - Select the `gmeet_summary` folder

3. **Configure API Key**
   - Click the extension icon
   - Click the settings gear icon (⚙️)
   - Enter your Gemini API key ([Get it here](https://aistudio.google.com/))
   - Click "Save API Key"

### From Chrome Web Store (Coming Soon)

Click [here](https://chrome.google.com/webstore) to install from the Chrome Web Store.

## 📖 Usage

1. **Join a Google Meet meeting**
2. **Enable captions** in Google Meet (Click CC button)
3. **Open the extension** (click the extension icon)
4. **Click "Start Recording"**
5. **Let the extension capture** captions while you focus on the meeting
6. **Choose a template** (optional)
7. **Click "Stop & Summarize"**
8. **Get your AI-generated summary** instantly!
9. **Export or share** in your preferred format

### Template Guide

- **Meeting Minutes**: Formal format with attendees, key points, decisions, and action items
- **Action Items Focus**: Emphasizes tasks with assignees and priorities
- **Brief Summary**: Concise executive summary for quick review
- **Detailed Notes**: Comprehensive documentation with full context
- **Daily Standup**: Agile format (completed/in-progress/blockers)

## 🔒 Privacy

**Your data stays on your device.**

- ✅ All data stored locally using Chrome's encrypted storage
- ✅ No tracking or analytics
- ✅ No account required
- ✅ Open source - code available for review
- ✅ Minimal permissions

Only external services:
- **Google Gemini API** (for summaries, using YOUR API key)
- **Notion API** (optional, using YOUR token)

[Read full privacy policy](PRIVACY.md)

## 📋 Requirements

- **Browser**: Google Chrome (latest version)
- **Meeting Platform**: Google Meet with captions enabled
- **API Key**: Free Google Gemini API key ([Get it here](https://aistudio.google.com/))
- **Optional**: Notion account for Notion integration

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3 (Modern design system with CSS variables)
- **JavaScript**: Vanilla JS (ES6+)
- **AI**: Google Gemini 1.5 Flash
- **Storage**: Chrome Storage API
- **Exports**: Client-side file generation
- **Fonts**: Google Fonts (Inter, Poppins)

## 📁 Project Structure

```
gmeet_summary/
├── manifest.json           # Extension manifest
├── popup.html             # Main popup interface
├── popup.js               # Popup logic
├── options.html           # Settings page
├── options.js             # Settings logic
├── content.js             # Caption capture script
├── background.js          # Service worker
├── styles.css             # Main stylesheet
├── design-tokens.css      # Design system
├── theme-manager.js       # Dark mode handler
├── export-manager.js      # Export functionality
├── templates.js           # Summary templates
├── statistics.js          # Analytics tracking
├── PRIVACY.md            # Privacy policy
└── icons/                # Extension icons
    ├── icon-16.png
    ├── icon-48.png
    └── icon-128.png
```

## 🎯 Features Roadmap

- [x] AI-powered summaries
- [x] Multiple export formats
- [x] Dark mode support
- [x] Template system
- [x] Statistics dashboard
- [x] Notion integration
- [ ] Zoom support
- [ ] Custom template creation UI
- [ ] Speaker photos
- [ ] Search in history
- [ ] Cloud sync

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💬 Support

- **Documentation**: Check out the [walkthrough](walkthrough.md)
- **Issues**: [GitHub Issues](https://github.com/yourusername/gmeet-summarizer/issues)
- **Chrome Web Store**: [Support Page](https://chrome.google.com/webstore)

## 🙏 Acknowledgments

- Google Gemini AI for powerful summarization
- Chrome Extensions API
- The open-source community

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/gmeet-summarizer?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/gmeet-summarizer?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/yourusername/gmeet-summarizer?style=social)

---

<div align="center">

**Made with ❤️ for productive meetings**

[Report Bug](https://github.com/yourusername/gmeet-summarizer/issues) · [Request Feature](https://github.com/yourusername/gmeet-summarizer/issues)

</div>
