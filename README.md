# Pulla Lithin Kumar — portfolio and AI lab

A responsive portfolio inspired by the supplied video references, with a charcoal and red theme, an approved transparent blazer portrait, particle effects, fractured-glass lines, scroll reveals, experience, education, technical skills, and four working algorithm demos.

## Run

Requires Node.js 24+; no package installation or API key is needed.

```sh
npm start
```

Open http://127.0.0.1:4173. Run meaningful algorithm and input validation checks with `npm test`.

The `dist/` directory contains the browser assets. `npm run build` embeds these assets into a Cloudflare Worker and the hosting manifest provisions the D1 binding `DB`. The schema migration is in `drizzle/0000_experiments.sql`. A static-only deployment can run calculations but cannot save experiments. Google Fonts are optional external requests; system fonts provide a fallback.

## Projects

| Project | Implementation | Demo URL fragment |
| --- | --- | --- |
| ContextLens | Paragraph chunking, TF-IDF vectors, cosine ranking, matched source terms | `#demo-retrieval` |
| SignalSense | Trainable multinomial Naive Bayes with Laplace smoothing and token evidence | `#demo-sentiment` |
| ClusterLab | K-means assignments, centroid updates, inertia, convergence visualization | `#demo-clusters` |
| EvalStudio | CSV validation, thresholds, precision/recall/F1, confusion matrix, JSON export | `#demo-evaluation` |

Project folders contain separate entry pages, usage notes, algorithm wrappers, and limitations. They share the tested `dist/algorithms.js` implementation and `dist/app.js` interface.

## Accurate representation

These are newly built portfolio experiments created with AI-assisted development. They are original implementations of standard algorithms, not copied repositories or previously deployed commercial products. No prior project history, performance results, customers, or sole-authorship claims are implied. The supplied resume is the source for employment, education, and certifications. The old resume projects are intentionally omitted from the portfolio project section.

The algorithms calculate locally in browser memory. Optional save/load uses a hosted D1 database with per-browser workspace isolation. A random workspace capability is stored locally, and only its hash is used to scope database records. Saved experiments are limited to 25 per project per workspace. Clearing browser storage loses access to those saved records. No login is required. ContextLens is lexical retrieval, not semantic RAG or an LLM. SignalSense uses a small illustrative dataset; it is not a production sentiment model and its scores are not calibrated. ClusterLab uses synthetic two-dimensional data and depends on initialization. EvalStudio's default data is synthetic, with metrics calculated from the displayed inputs.

## Contact and assets

The contact form composes an email through `mailto:`. It has no delivery backend; visitors must send the message in their email application. The resume download is the original supplied PDF and still contains its original GitHub link (`lithinkumar1234`); the portfolio uses the confirmed account `lithinkumar124`.

The professional portrait is an AI-edited version of the owner's photograph, approved in this chat. Personal photos, resume content, and brand identity are not licensed for reuse. The source code license is in `LICENSE`.

## Files

- `dist/index.html`: portfolio content
- `dist/style.css`: responsive visual design and reduced-motion support
- `dist/app.js`: interactions and four demo interfaces
- `dist/algorithms.js`: pure algorithm implementations, also usable in Node.js
- `projects/`: independently addressable project entry points and documentation
- `tests/algorithms.test.cjs`: retrieval, training, convergence, metrics and malformed data tests
- `server.cjs`: local static preview server

## Interview preparation

Before presenting these projects, run each experiment with your own data and study `PROJECT_GUIDE.md`. Extend the implementation and document your own decisions and findings. The demonstrations show functioning code; they do not substitute for understanding or independently verified production experience.
