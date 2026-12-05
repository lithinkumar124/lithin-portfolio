# ContextLens

Lexical document retrieval with TF-IDF and cosine similarity.

An original, newly built portfolio experiment by Pulla Lithin Kumar, developed with AI assistance. It is not a claim of prior production work or independent sole authorship.

## Run the interactive demo

From the repository root, run `npm start`, then open http://127.0.0.1:4173/projects/contextlens/index.html. No dependencies, account, server AI service or API key are required.

## Source

- Algorithm exports: `projects/contextlens/index.cjs`
- Tested shared implementation: `dist/algorithms.js`
- Demo interface: `dist/app.js`
- Standalone entry page: `dist/projects/contextlens/index.html`
- Checks: `npm test` from the root
- Implementation, limitations and interview questions: `PROJECT_GUIDE.md`

All text processing, model training, clustering and metric computation happens in browser memory. Inputs are not uploaded. The sample data is illustrative. Read the project-specific limitations in the guide before presenting results.

Source code is MIT licensed; personal photos and resume are excluded.
