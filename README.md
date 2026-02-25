# VC Scout | Intelligent Sourcing

A precision AI scout and live intelligence interface for VC analysts, built for speed and thesis-driven curation. 

## Core Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + `shadcn/ui`
- **State Mgmt:** Zustand + `localStorage` persistence
- **Live Enrichment:** Cheerio (Scraping) + Google Gemini API (Structured Entity Extraction)

## First Principles Approach
This project was conceptualized by evaluating the core problem: VC analysts waste too much time checking manual platforms and wrangling disjointed text. The solution prioritizes:
1. **Speed & "The Vibe"**: Rapid UI interactions using local state for saving searches, lists, and filtering without DB roundtrips.
2. **Explainability**: The enrichment engine explicitly parses websites for thesis-aligned data (keyword mapping, what they do, derived signals).
3. **Safety First**: Environment variables securely abstracted on the server endpoint (`/api/enrich`) rather than exposing keys to the client.

## Running Locally

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env.local` file at the root. We use Gemini 2.5 Pro via the new SDK for structured extraction because it's fast, free tier is generous, and JSON conformance is fantastic.
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   *(Note: if you do not provide a key, the `/api/enrich` endpoint will still work using a simulated mock response to ensure the UI review is successful).*

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Features Included (MVP)
- App Shell & Global Layout
- Persistent "Custom Lists" (creation, mapping, CSV export)
- Persistent "Saved Searches" (filter preservation)
- Companies Dashboard (pagination, search, column sorting)
- Live AI Profile Enrichment (Extracts summary, signals, keywords)
- Analyst Note Taking (auto-saves to local storage)

## Known Limitations / Trade-offs
Due to the 8-hour sprint constraints:
- Used `localStorage` via Zustand instead of a real Entity Store/Postgres DB. 
- The AI Scraper currently uses basic Node `fetch` + `cheerio`. In production, this would be replaced with a robust headless browser (Puppeteer/Playwright) or Firecrawl for SPA/React heavy sites.
- Vector Store similarities and Slack integrations (from the "Stretch" architecture diagram) were omitted to focus purely on a high-polish MVP UI.

---
Built with Vibe.
