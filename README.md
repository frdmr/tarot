# The Tarot Workbench v0.1.0
A PossumWorks project. Static vanilla JavaScript, no external runtime dependencies.
## Run
Node 20+: npm start (http://localhost:8787). npm test; npm run build.
Cloudflare Pages: build command node build.js, output directory dist. No backend or environment variables. No service worker. HTML refresh is no-cache.
## Current scope
Six spread families (three variations of the three-card spread), remaining-deck state, seed, reversal probability, cut, fan and physical entry, manual reveal, clarifiers, undo, encyclopedia search, basic journal backup/restore and Markdown/JSON/print exports, simple coordinate-based custom spreads.
## Limitations
Original scans could not be downloaded in this environment; fallback text labels are deliberate. The 78-card profiles are initial editorial entries rather than the requested long-form essays. Advanced features and full browser QA remain outstanding. LocalStorage is used for private journal data; back up regularly. No repo or deployment created.
