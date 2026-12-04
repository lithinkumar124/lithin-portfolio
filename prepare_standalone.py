"""Prepare four independent, dependency-free Node/SQLite project repositories."""
from pathlib import Path
import shutil,json
ROOT=Path(__file__).resolve().parent
OUT=ROOT.parent/'lithin-ai-projects'
app=(ROOT/'dist/app.js').read_text(encoding='utf-8')
replacements=[
    ("$('#source-text').value=sampleDocument;function run()", "$('#source-text').value=sampleDocument;window.AILabState={snapshot:()=>({source:$('#source-text').value,query:$('#search-query').value}),restore:s=>{$('#source-text').value=String(s.source||'');$('#search-query').value=String(s.query||'');run();}};function run()"),
    ('function predict(){const text=', "window.AILabState={snapshot:()=>({examples,review:$('#review-text').value}),restore:s=>{if(!Array.isArray(s.examples)||s.examples.length>100||s.examples.some(e=>typeof e.text!=='string'||!['positive','negative'].includes(e.label)))throw Error('Invalid training data');examples=s.examples;$('#review-text').value=String(s.review||'');refresh();}};function predict(){const text="),
    ('iterations=0,assignments=[],timer=null;const stopRun=', "iterations=0,assignments=[],timer=null;window.AILabState={snapshot:()=>({points,centroids,iterations}),restore:s=>{const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1;if(!Array.isArray(s.points)||s.points.length>500||!s.points.every(valid)||!Array.isArray(s.centroids)||s.centroids.length<2||s.centroids.length>5||!s.centroids.every(valid))throw Error('Invalid clustering data');stopRun();points=s.points;centroids=s.centroids;iterations=Number(s.iterations)||0;$('#cluster-count').value=String(centroids.length);assignments=AILab.assignClusters(points,centroids);draw();$('#cluster-status').textContent='Saved experiment restored.';}};const stopRun="),
    ("function csv(){return 'score,label", "window.AILabState={snapshot:()=>({rows,threshold:Number($('#eval-threshold').value)}),restore:s=>{if(!Array.isArray(s.rows))throw Error('Invalid evaluation data');rows=AILab.parseEvaluationCSV('score,label\\n'+s.rows.map(r=>r.score+','+r.label).join('\\n'));$('#eval-csv').value=csv();$('#eval-threshold').value=String(Math.max(0,Math.min(1,Number(s.threshold)||0)));refresh();}};function csv(){return 'score,label")
]
for old,new in replacements:
    assert app.count(old)==1,old
    app=app.replace(old,new)
projects=[('contextlens','retrieval','ContextLens','TF-IDF document retrieval'),('signalsense','sentiment','SignalSense','Trainable Naive Bayes sentiment classification'),('clusterlab','clusters','ClusterLab','Interactive K-means clustering'),('evalstudio','evaluation','EvalStudio','Classification threshold evaluation')]
for slug,demo,title,description in projects:
    dest=OUT/slug;(dest/'public/assets').mkdir(parents=True,exist_ok=True)
    for filename in ['algorithms.js','style.css']:
        shutil.copyfile(ROOT/'dist'/filename,dest/'public'/filename)
    (dest/'public/app.js').write_text(app,encoding='utf-8')
    shutil.copyfile(ROOT/'dist/assets/favicon.svg',dest/'public/assets/favicon.svg')
    html=(ROOT/'dist/projects'/slug/'index.html').read_text(encoding='utf-8').replace('../../style.css','style.css').replace('../../assets/favicon.svg','assets/favicon.svg').replace('../../algorithms.js','algorithms.js').replace('../../app.js','app.js').replace('../../index.html#projects','https://pulla-lithin-kumar-ai.sparklingcucumber.chatgpt.site/#projects').replace('</head>','<link rel="stylesheet" href="persistence.css"></head>').replace('</body>','<script src="persistence.js"></script></body>')
    (dest/'public/index.html').write_text(html,encoding='utf-8')
    for filename in ['server.cjs','persistence.js','persistence.css','server.test.cjs']:
        source=ROOT/'standalone-template'/filename
        target=dest/('public' if filename.startswith('persistence') else '')/filename
        shutil.copyfile(source,target)
    (dest/'package.json').write_text(json.dumps({'name':slug,'version':'1.0.0','private':True,'description':description+' with SQLite experiment persistence','engines':{'node':'>=24.0.0'},'scripts':{'start':'node server.cjs','test':'node --test server.test.cjs'},'project':{'slug':slug,'demo':demo,'title':title}},indent=2)+'\n',encoding='utf-8')
    (dest/'.gitignore').write_text('data/\nnode_modules/\n*.log\n',encoding='utf-8')
    shutil.copyfile(ROOT/'LICENSE',dest/'LICENSE')
    guide=(ROOT/'PROJECT_GUIDE.md').read_text(encoding='utf-8')
    (dest/'ALGORITHM_GUIDE.md').write_text(guide,encoding='utf-8')
    (dest/'README.md').write_text(f'''# {title}

{description}, with a working browser interface, HTTP API, and a persistent SQLite database for saved experiments. Built as a new portfolio project by Pulla Lithin Kumar with AI-assisted development. No prior production work or sole-authorship claims are implied.

## Run

Install Node.js 24 or newer. No npm dependencies, API keys or paid services are required.

```sh
npm start
```

Open http://127.0.0.1:4174. The interactive app opens automatically. Use **Save experiment** to save your current work, then select a saved entry and choose **Load** to restore it, including after a server restart.

Run `npm test` for API/database checks. Set `PORT` to select another local port. The server binds to loopback by default. `HOST` may be configured deliberately for hosting.

## Database

On first launch, the app creates `data/experiments.sqlite` with the schema:

```sql
CREATE TABLE experiments (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL
);
```

Each experiment is a JSON snapshot of the current {title} workspace. Saved input data is private to your server, not the GitHub repository. Database files are excluded from Git. SQLite WAL mode supports ordinary concurrent local access. A persistent disk is required when hosting; ephemeral serverless storage will not retain experiments.

## API

- `GET /api/health`: server/database status
- `GET /api/experiments`: saved experiment IDs, names and timestamps
- `POST /api/experiments`: JSON `{{"name":"Experiment name","payload":{{...}}}}`
- `GET /api/experiments/:id`: load a saved experiment

The API enforces a 512 KB JSON body limit, validates names/payload shape, uses parameterized SQL, and rejects browser writes from other origins. This is a single-user local app. Add authentication, authorization, HTTPS, rate limiting and per-user data isolation before exposing a database-backed deployment to the public internet.

## Project structure

- `public/index.html`: independent project entry point
- `public/app.js`: demo logic and snapshot/restore hooks
- `public/algorithms.js`: actual algorithm implementations
- `public/persistence.js`: save/load interface and API requests
- `server.cjs`: static server and SQLite API
- `server.test.cjs`: temporary-database persistence and input-validation checks
- `ALGORITHM_GUIDE.md`: algorithms, limitations and interview discussion

The calculations run in the browser. The server stores snapshots; it is not a hosted AI inference service. Synthetic examples are illustrative, and no production accuracy is claimed. The portfolio's hosted demo remains browser-only until this server is deployed on a suitable persistent host.
''',encoding='utf-8')
print(json.dumps({'prepared':[str(OUT/p[0]) for p in projects]}))
