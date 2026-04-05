# Locus Reader

**A distraction-free adaptive reading environment that implicitly learns how you read.**

---

## Overview

Locus Reader is an intelligent reading platform that automatically detects which words are causing friction for the reader and injects definitions in real-time — without any button presses. The system uses client-side telemetry to monitor reading behavior and adapts the text on the fly.

---

## Features

### 1. Zero-Chrome Reading UI
The toolbar automatically hides when scrolling is detected, leaving nothing but the text on screen. Move the mouse or stop scrolling to bring it back.

### 2. Implicit Telemetry Engine
Tracks reading behavior entirely client-side with no external calls:
- Scroll velocity (slow / normal / fast)
- Word hover dwell time
- Friction score — how much the reader is struggling
- Live comprehension percentage (shown in the ring on the toolbar)

Click the **Telemetry** button to open the live stats sidebar.

### 3. Dynamic Text Adaptation
Hover over any complex word for 0.65 seconds. The system detects hesitation and injects a definition or simpler synonym inline. Color coding:
- **Blue** — ESL translation in the selected language
- **Yellow** — simpler English synonym
- **Green** — full English definition

### 4. ESL Multi-Language Support
Select a secondary language from the toolbar dropdown (ES / FR / HI). Definitions will appear in that language instead of English. Supports Spanish, French, and Hindi.

### 5. Deep State Persistence
Scroll position, triggered definitions, and comprehension score are saved to localStorage and restored on hard browser refresh automatically.

### 6. Ambient Eye-Strain Adjustment
After 10 minutes of reading, the system gradually:
- Warms the background color from cool white to soft cream
- Increases font weight slightly
- Opens up line height for easier scanning

### 7. Local Document Upload
Click **Upload** to drag and drop a `.txt` or `.md` file. The engine strips all Markdown formatting and injects the clean text into the adaptive reading environment. Definitions still work on recognized vocabulary.

### 8. Session Review Sheet
Every word you hesitated on is recorded automatically. Click **Review** at any time to see a clean summary sheet of terms and their definitions, built passively as you read.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 18 + Vite |
| Animations | Framer Motion |
| Fonts | Lora (serif) + JetBrains Mono (bundled locally) |
| State Persistence | localStorage (no backend required) |
| Telemetry | Pure client-side JavaScript |
| Styling | Inline React styles + CSS variables |

---

## Project Structure

```
locus-reader/
├── src/
│   ├── App.jsx                  # Root component, scroll handling, state
│   ├── index.css                # Global styles, CSS variables, fonts
│   ├── components/
│   │   ├── AdaptiveWord.jsx     # Word hover detection + definition injection
│   │   ├── Paragraph.jsx        # Renders text token by token
│   │   ├── Toolbar.jsx          # Auto-hiding top bar + comprehension ring
│   │   ├── TelemetryPanel.jsx   # Live stats sidebar
│   │   ├── UploadZone.jsx       # Drag-and-drop file loader + Markdown stripper
│   │   └── ReviewSheet.jsx      # End-of-session concept review
│   ├── hooks/
│   │   ├── useTelemetry.js      # Scroll velocity, friction, comprehension logic
│   │   ├── usePersistence.js    # localStorage save and restore
│   │   └── useEyeStrain.js      # Ambient font and background adjustments
│   └── data/
│       └── sampleText.js        # Sample content + word definitions + ESL maps
├── public/
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- Node.js v18 or higher — download from https://nodejs.org

### Installation

```bash
# 1. Extract the ZIP
# 2. Navigate into the project folder
cd locus-reader

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
```

The `dist/` folder can be deployed to any static hosting service — Vercel, Netlify, GitHub Pages, etc.

---

## How to Use

| Action | What happens |
|---|---|
| Scroll down | Toolbar hides, focus mode activates |
| Hover a word for 0.65s | Definition appears inline |
| Change language to ES/FR/HI | Definitions appear in that language |
| Click **Adapt** | Toggle adaptive definitions on or off |
| Click **Telemetry** | Open live reading stats panel |
| Click **Upload** | Load your own .txt or .md file |
| Click **Review** | See all words you struggled with |
| Refresh the page | Scroll position is automatically restored |

---

## Sample Dataset

The built-in sample text is from the domain of cognitive neuroscience — chosen deliberately for its high density of complex vocabulary, making it ideal for demonstrating adaptive definitions and ESL support.

To use your own content, click **Upload** and drop any `.txt` or `.md` file.

---

## Author
THE BRATS
