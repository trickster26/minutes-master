# Privacy Policy for Minutes Master

**Last Updated: December 2, 2024**

## Overview

Minutes Master is a Chrome extension that captures Google Meet captions and generates AI-powered meeting minutes. We are committed to protecting your privacy and being transparent about how we handle your data.

## Information We Collect

### Data Stored Locally on Your Device

The extension stores the following information locally on your device using Chrome's secure storage:

1. **API Keys**
   - Your Google Gemini API key
   - Your Notion integration token (optional, if you use Notion integration)
   - Your Notion page ID (optional)

2. **Meeting Data**
   - Meeting transcripts (captions captured from Google Meet)
   - Generated summaries
   - Meeting statistics (count, duration)
   - Recent summary history (last 5 meetings)

3. **User Preferences**
   - Theme preference (light/dark mode)
   - Selected summary template
   - Extension settings

### Data Transmitted to Third Parties

1. **Google Gemini API**
   - When you generate a summary, the meeting transcript is sent to Google's Gemini API to create the summary
   - This is done using your personal API key
   - Google's privacy policy applies: https://policies.google.com/privacy

2. **Notion API** (Optional)
   - Only if you choose to use the Notion integration
   - Summary and transcript data are sent to Notion using your integration token
   - Notion's privacy policy applies: https://www.notion.so/privacy

## How We Use Your Information

- **API Keys**: Used solely to authenticate with Google Gemini API and Notion API (if configured)
- **Meeting Transcripts**: Used to generate summaries and maintain local history
- **Statistics**: Used to display your meeting count and time saved
- **Preferences**: Used to customize your experience

## Data Storage and Security

- **All data is stored locally** on your device using Chrome's encrypted storage
- **No data is sent to our servers** - we don't have any servers
- **No analytics or tracking** - we don't collect usage data or analytics
- **No account required** - the extension works entirely on your device
- Data persists until you manually clear it or uninstall the extension

## Data Sharing

We do NOT:
- Sell your data to third parties
- Share your data with advertisers
- Use your data for marketing purposes
- Collect personal information beyond what's necessary for the extension to function
- Track your browsing activity outside of Google Meet

## Your Data Rights

You have complete control over your data:

- **Access**: All your data is stored locally and accessible to you
- **Delete**: You can clear all data by:
  - Clicking "Clear Transcript" in the extension
  - Uninstalling the extension
  - Using Chrome's extension storage management
- **Export**: You can export your summaries using the built-in export features (TXT, Markdown, PDF, JSON)

## Permissions Explained

The extension requires the following Chrome permissions:

1. **storage**: To save your API keys, preferences, and meeting history locally
2. **activeTab**: To access the current Google Meet tab when you click "Start Recording"
3. **scripting**: To inject the caption capture script into Google Meet pages

### Host Permissions:

1. **https://meet.google.com/***: To capture captions from Google Meet
2. **https://generativelanguage.googleapis.com/***: To send transcripts to Gemini API for summary generation
3. **https://api.notion.com/***: To send summaries to Notion (optional feature)

## Children's Privacy

This extension is not intended for children under 13 years of age. We do not knowingly collect data from children.

## Changes to This Privacy Policy

We may update this privacy policy from time to time. We will notify users of any material changes by updating the "Last Updated" date.

## Open Source

This extension's code is available for review. You can inspect exactly how your data is handled.

## Contact

If you have questions about this privacy policy or how your data is handled, please:
- Review the extension's source code
- Contact us through the Chrome Web Store support page

## Compliance

This extension complies with:
- Chrome Web Store Developer Program Policies
- General Data Protection Regulation (GDPR)
- California Consumer Privacy Act (CCPA)

---

**Summary**: Minutes Master stores all your data locally on your device. We don't have servers, don't collect analytics, and don't share your data with anyone. The only external services used are Google Gemini API (for meeting minutes generation) and Notion API (optional), which you explicitly configure with your own API keys.
