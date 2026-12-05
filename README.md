# Pulla Lithin Kumar — portfolio and project studio

Public portfolio: https://pulla-lithin-kumar-ai.sparklingcucumber.chatgpt.site/

A responsive portfolio with five WebGL glass solids, scroll-driven 3D project cards and four browser applications. Each Launch button opens an actual app in a new tab. These are new AI-assisted portfolio implementations, not claims of previous production employment or original model training.

| App | Live demo | Source |
| --- | --- | --- |
| RoadWatch | [Open](https://pulla-lithin-kumar-ai.sparklingcucumber.chatgpt.site/projects/roadwatch/) | [Repository](https://github.com/lithinkumar124/roadwatch) |
| AccessLens | [Open](https://pulla-lithin-kumar-ai.sparklingcucumber.chatgpt.site/projects/accesslens/) | [Repository](https://github.com/lithinkumar124/accesslens) |
| FitMirror | [Open](https://pulla-lithin-kumar-ai.sparklingcucumber.chatgpt.site/projects/fitmirror/) | [Repository](https://github.com/lithinkumar124/fitmirror) |
| RelayOps | [Open](https://pulla-lithin-kumar-ai.sparklingcucumber.chatgpt.site/projects/relayops/) | [Repository](https://github.com/lithinkumar124/relayops) |

## Run and check

Node.js 24+ is required. `npm start` serves http://127.0.0.1:4173; `npm test` checks algorithms and database isolation. No npm installation or paid API keys are required. Browser model runtimes and weights download from credited public sources at first use, so internet access is required for inference.

`node build-worker.mjs` generates the Cloudflare Worker artifact. The hosted database is D1; local development creates SQLite in ignored data/. Keep deployment credentials outside files. Source is AGPL-3.0; personal assets are excluded. See THIRD_PARTY_NOTICES.md and PROJECT_GUIDE.md.

## Motion architecture

The hero is captured once after fonts and the portrait decode, then used as one shared GPU texture across five beveled extruded glass meshes. Shaders are compiled before scroll use. Passive scroll schedules a single animation frame and sets transforms directly, without spring interpolation, cloned hero DOM trees or per-frame texture uploads. Resolution is capped at 1280 render pixels across. Reduced-motion users get normal content, and unsupported WebGL falls back to the HTML hero.

Project cards use cached document positions with scroll-driven perspective, roll and translation. The star field has fewer particles without per-dot shadow blur. Animation CPU submission times are not a measurement of total GPU frame time or a guarantee for every device.

## Data and privacy

Images and face landmarks are processed in the browser. Saved sessions store reports, frame settings or synthetic dispatch scenarios, not uploaded images. A randomly generated browser workspace key is hashed server-side to partition records. This is a capability-based demo workspace, not an authenticated account or a place for confidential records. Resetting browser storage loses the key. Schema migrations are in drizzle/; database files are excluded from Git.

Old learning exercises remain available at their historic routes but are no longer featured. The four new applications and their limits are described in the engineering guide.
