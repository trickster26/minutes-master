# Chrome Web Store Submission Checklist

## ✅ Pre-Submission Checklist

### Required Files
- [x] manifest.json with correct version (2.0.0)
- [ ] Icons (16x16, 48x48, 128x128) - See icon creation instructions below
- [x] Privacy policy (PRIVACY.md)
- [x] Store description (STORE_DESCRIPTION.md)
- [x] README.md

### Icon Creation

**IMPORTANT**: You need to create three icon sizes. Here are your options:

#### Option 1: Use a Design Tool (Recommended)
1. Use Figma, Canva, or Photoshop
2. Create icons at 16x16, 48x48, and 128x128 pixels
3. Design concept: Purple-blue gradient (#667eea to #764ba2) background with:
   - Microphone + document symbol OR
   - Speech bubble + checklist OR
   - "M" letter with sparkles
4. Save as PNG files
5. Create `icons` folder in `u:\gmeet_summary\`
6. Save as: `icon-16.png`, `icon-48.png`, `icon-128.png`

#### Option 2: Use Online Icon Generator
1. Visit: https://favicon.io/favicon-generator/ or https://realfavicongenerator.net/
2. Upload a simple logo or use text generator
3. Generate all sizes
4. Download and rename to match the required names

#### Option 3: Temporary Placeholder
1. Create simple colored squares as placeholders
2. Use any image editor or even Paint
3. This allows you to test submission process
4. Replace with proper icons later

### Testing Checklist
- [ ] Load extension in Chrome (developer mode)
- [ ] Configure Gemini API key in settings
- [ ] Test theme toggle (light/dark/auto)
- [ ] Record a real Google Meet meeting
- [ ] Test all 5 summary templates
- [ ] Test all export formats (TXT, MD, PDF, JSON)
- [ ] Test Email share functionality
- [ ] Test Notion integration (if applicable)
- [ ] Test on different screen sizes
- [ ] Check for console errors
- [ ] Verify statistics update correctly
- [ ] Test history (copy functionality)

### Chrome Web Store Assets Needed

#### Screenshots (REQUIRED - at least 1, up to 5)
**Size**: 1280x800 or 640x400 pixels

Recommended screenshots:
1. **Main popup** - Show the extension interface with gradient header, stats, and buttons
2. **Summary generated** - Show a completed summary with export options
3. **Dark mode** - Showcase dark theme
4. **Templates** - Show template selector
5. **Settings page** - Show the options/settings interface

**How to capture:**
1. Load the extension
2. Open the popup
3. Use Windows Snipping Tool or Snip & Sketch
4. Crop to show only the extension (no browser chrome)
5. Resize to 1280x800 if needed

#### Promotional Images (OPTIONAL but recommended)

**Small Tile** (440x280):
- Feature highlight or app icon with tagline
- "Transform Meetings into Summaries"

**Large Tile** (920x680):
- More detailed showcase
- Multiple features shown

**Marquee** (1400x560):
- Banner-style promotional image

### Store Listing Information

**Short Description** (132 chars max):
```
Transform Google Meet meetings into AI-powered summaries with modern UI, dark mode, and multiple export formats.
```

**Detailed Description**:
- Already prepared in `STORE_DESCRIPTION.md`
- Copy the content to the Chrome Web Store listing

**Category**: Productivity

**Language**: English

**Privacy Policy URL**:
- Upload PRIVACY.md to GitHub or your website
- Provide the URL (e.g., https://github.com/yourusername/gmeet-summarizer/blob/main/PRIVACY.md)

## 📋 Submission Steps

### 1. Chrome Web Store Developer Account
- [ ] Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
- [ ] Pay $5 one-time registration fee (if not already registered)

### 2. Create New Item
- [ ] Click "New Item"
- [ ] Upload ZIP file containing all extension files
   ```bash
   # Create a ZIP of your extension folder
   # Make sure to include:
   # - manifest.json
   # - All .html, .js, .css files
   # - icons/ folder with all three sizes
   # - Any other required files
   ```

### 3. Fill Out Store Listing
- [ ] Upload screenshots (minimum 1, maximum 5)
- [ ] Add promotional images (optional)
- [ ] Paste detailed description from STORE_DESCRIPTION.md
- [ ] Add short description
- [ ] Select category: Productivity
- [ ] Add language: English
- [ ] Provide privacy policy URL

### 4. Distribution Settings
- [ ] Choose visibility: Public, Unlisted, or Private
- [ ] Select regions (can choose all countries)
- [ ] Set pricing (Free)

### 5. Privacy & Legal
- [ ] Declare permissions usage:
  - **storage**: "To save user preferences, API keys, and meeting history locally"
  - **activeTab**: "To capture captions from the active Google Meet tab"
  - **scripting**: "To inject caption capture functionality into Google Meet"
- [ ] Confirm you have rights to all content
- [ ] Provide privacy policy URL
- [ ] Accept developer agreement

### 6. Review & Publish
- [ ] Review all information
- [ ] Click "Submit for Review"
- [ ] Wait for review (typically 1-3 days)

## 🔍 Common Review Rejection Reasons

- Missing or low-quality icons
- Missing privacy policy
- Insufficient screenshots
- Permissions not properly explained
- Misleading description
- Keyword stuffing

## 🎯 After Approval

- [ ] Share the Chrome Web Store link
- [ ] Monitor reviews and ratings
- [ ] Respond to user feedback
- [ ] Plan updates based on user requests

## 📊 Version Update Process

When you need to update the extension:

1. Update `version` in manifest.json
2. Make your code changes
3. Test thoroughly
4. Create new ZIP
5. Go to Chrome Web Store Dashboard
6. Click on your extension
7. Click "Package" tab
8. Upload new ZIP
9. Update any store listing changes
10. Submit for review

## 💡 Tips for Success

- Use high-quality screenshots with annotations
- Write a clear, benefit-focused description
- Respond to user reviews promptly
- Keep the extension updated with bug fixes
- Monitor Chrome Web Store policies for changes

---

**Current Status**: Ready for icon creation and screenshot capture

**Next Steps**:
1. Create icons (see options above)
2. Take screenshots of the extension
3. Host privacy policy online
4. Create ZIP file
5. Submit to Chrome Web Store!
