from pathlib import Path
import json
ROOT=Path(__file__).resolve().parent
projects=[('contextlens','retrieval','ContextLens','Lexical document retrieval with TF-IDF and cosine similarity.','retrieve'),('signalsense','sentiment','SignalSense','A trainable multinomial Naive Bayes sentiment classifier.','trainNaiveBayes'),('clusterlab','clusters','ClusterLab','An interactive K-means clustering workbench.','assignClusters,kmeansStep'),('evalstudio','evaluation','EvalStudio','Threshold evaluation, CSV validation and classification metrics.','evaluate,parseEvaluationCSV')]
for slug,demo,title,description,exports in projects:
    page=ROOT/'dist'/'projects'/slug;page.mkdir(parents=True,exist_ok=True)
    page.joinpath('index.html').write_text(f'''<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{description}"><title>{title} | Pulla Lithin Kumar</title><link rel="stylesheet" href="../../style.css"><link rel="icon" href="../../assets/favicon.svg"></head><body data-default-demo="{demo}"><main id="projects" class="section" style="padding-top:80px"><p class="eyebrow">PULLA LITHIN KUMAR / AI LAB</p><h1 style="font:700 70px var(--display)">{title}</h1><p>{description}</p><p class="demo-note">A portfolio experiment built with AI-assisted development. Runs locally in your browser.</p><button class="button primary" data-demo="{demo}">Launch {title}</button><a href="../../index.html#projects" class="button secondary">Back to portfolio</a></main><dialog id="demo-dialog" aria-labelledby="demo-title"><div class="demo-header"><div><p class="eyebrow">INTERACTIVE AI LAB</p><h2 id="demo-title"></h2></div><button class="close-demo" aria-label="Close demo">✕</button></div><div id="demo-content"></div></dialog><script src="../../algorithms.js"></script><script src="../../app.js"></script></body></html>''',encoding='utf-8')
    source=ROOT/'projects'/slug;source.mkdir(parents=True,exist_ok=True)
    source.joinpath('index.cjs').write_text('const { '+exports+' } = require(\'../../dist/algorithms.js\');\nmodule.exports = { '+exports+' };\n',encoding='utf-8')
    source.joinpath('README.md').write_text(f'''# {title}

{description}

An original, newly built portfolio experiment by Pulla Lithin Kumar, developed with AI assistance. It is not a claim of prior production work or independent sole authorship.

## Run the interactive demo

From the repository root, run `npm start`, then open http://127.0.0.1:4173/projects/{slug}/index.html. No dependencies, account, server AI service or API key are required.

## Source

- Algorithm exports: `projects/{slug}/index.cjs`
- Tested shared implementation: `dist/algorithms.js`
- Demo interface: `dist/app.js`
- Standalone entry page: `dist/projects/{slug}/index.html`
- Checks: `npm test` from the root
- Implementation, limitations and interview questions: `PROJECT_GUIDE.md`

All text processing, model training, clustering and metric computation happens in browser memory. Inputs are not uploaded. The sample data is illustrative. Read the project-specific limitations in the guide before presenting results.

Source code is MIT licensed; personal photos and resume are excluded.
''',encoding='utf-8')
print(json.dumps({'projects':[p[0] for p in projects]}))
