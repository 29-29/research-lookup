# Research Lookup

A lightweight Chrome extension that adds right-click context menu entries to quickly search selected text across academic research sites like Google Scholar and Sci-Hub.

## Features

- **Context Menu Integration**: Highlight any text on a webpage and right-click to search across configured research sites
- **Customizable Sites**: Add, remove, or disable search engines via the popup settings
- **Sync Storage**: Settings are synced across browsers via Chrome sync
- **Zero Dependencies**: Built with vanilla JavaScript, no frameworks required

## Default Sites

- Google Scholar
- Sci-Hub

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked** and select the project directory

## Usage

1. Highlight any text on a webpage
2. Right-click to open the context menu
3. Select a research site to search (e.g., "Search Google Scholar")
4. A new tab will open with the search results

### Managing Sites

Click the extension icon to open the settings popup where you can:

- **Toggle** sites on/off
- **Remove** existing sites
- **Add** custom search sites (use `%s` as the placeholder for the search query)

## Project Structure

```
├── manifest.json      # Extension manifest (MV3)
├── background.js      # Service worker for context menus
├── popup.html         # Settings popup UI
├── popup.js           # Popup logic
├── package.json       # Dev dependencies
└── jsconfig.json      # JavaScript config
```