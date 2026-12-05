# Engineering guide

## Architecture and persistence

- dist/index.html selects this app; dist/products.js contains a shared studio runtime with lazy model loading.
- dist/product-core.js contains pure geometry/detection/routing algorithms.
- worker/router.mjs serves the API and fixed model resource; server.cjs adapts it to Node HTTP and SQLite.
- drizzle/0000_experiments.sql creates the schema; tests/ covers algorithm edge cases and browser workspace isolation.

Run Node.js 24+ with `npm start` (http://127.0.0.1:4173), then `npm test`. No paid keys or npm install are required; first-use inference needs internet access to the pinned runtime/model sources. Only RoadWatch requests the ONNX model proxy.

SQLite is created in ignored data/ and survives local server restarts. Hosted demos use the portfolio's D1 database and the same API. A random browser key partitions saved records; it is a demo capability, not a signed-in user account. Do not save confidential data. GitHub hosts source code, not a running database. A deployment needs persistent storage, HTTPS and abuse controls before broader production use.

API: GET /api/health; GET/POST /api/projects/SLUG/experiments; GET /api/projects/SLUG/experiments/:id. Requests require X-Workspace-Key (browser UUID). SQL is parameterized; writes validate body size, JSON and origin. There is a 25-record-per-workspace/project retention cap.

## Honest project scope

Built for Pulla Lithin Kumar with AI-assisted development. Upstream model training and library work are explicitly credited in THIRD_PARTY_NOTICES.md. Learn the pipeline, modify it, gather evaluation evidence and explain the tradeoffs; do not claim pretrained models or upstream research as independently authored work. These repositories do not claim acceptance by any employer or guaranteed recruitment outcomes.


# RoadWatch

## Working pipeline

1. Decode a JPEG, PNG or WebP (12 MB / 24 MP limit).
2. Letterbox RGB input to 640 by 640 with padding value 114, normalize to float32 NCHW.
3. Fetch the fixed ONNX release through the same-origin proxy and verify SHA-256.
4. Run ONNX Runtime Web in a Web Worker with one WASM thread, keeping inference off the main UI thread.
5. Decode four-class YOLO output, filter by user threshold, perform class-aware non-maximum suppression, and undo the letterbox transform.
6. Draw reviewable boxes; export JSON or an annotated PNG; save only the report and settings.

## What to explain in an interview

Explain why letterboxing preserves aspect ratio, why score threshold and IoU threshold solve different problems, why NMS is class-aware, and why the main thread should not block on WASM inference. The worker receives transferable pixel tensors. Explain download integrity and why pinning the model release matters.

The detector recognizes longitudinal, transverse and alligator cracks plus potholes. It is an imperfect upstream research baseline. Low recall means an empty result does not mean a road is safe. Model confidence is not physical severity. The included Czech sample currently produces a crack detection at the default threshold; do not claim it demonstrates reliable pothole recall.

## Evaluation plan

Use consented local road imagery and held-out RDD2022 splits. Track per-class precision, recall, mAP, false negatives and device latency. Stratify by weather, lighting and camera domain. Compare against the upstream baseline before changing the model. No such new evaluation or retraining is claimed in this repository. Future work includes active-learning review, location consent, calibration and human repair prioritization.


# AccessLens

## Working pipeline

Tesseract.js runs OCR in its worker, producing recognized words, text and model confidence. COCO-SSD is a separate optional object detection task with annotated boxes; it is not a generative scene description. The browser SpeechSynthesis API reads the result at the selected rate. Voice availability depends on the device. Reports can be exported and saved without the original image.

The station sign is generated on canvas, then passed to the actual OCR model. Text is not filled from a sample answer. Uploads support JPEG, PNG and WebP with size limits.

## What to explain in an interview

Explain OCR segmentation versus object detection, why OCR confidence is not calibrated accuracy, and how local processing changes privacy and memory requirements. Explain lazy-loading model dependencies, explicit loading/error states, speech cancellation and escaping OCR text before rendering HTML.

This is an assistive reading prototype, not obstacle avoidance or independent navigation. It can omit words, misread critical text and miss objects outside COCO's classes. It does not diagnose disability or claim user-study validation.

## Evaluation plan

Measure character/word error rate on consented printed signs with varied blur, rotation and illumination; measure detection precision/recall by object class. Test keyboard use and screen readers with users, and check speech intelligibility. Compare preprocessing approaches without leaking test examples into tuning. Future work: language selection, perspective rectification, document layout reading and explicit image quality feedback.


# FitMirror

## Working pipeline

FaceMesh estimates 468 face landmarks. A temporary canvas gives inference consistent pixel dimensions independently of CSS image sizing. The fitting transform uses the outer eye landmarks for center/span/roll and nose offset for an approximate yaw. The renderer maps these coordinates to an orthographic 3D scene over an object-fit-contained portrait.

Frames are procedural Three.js geometry: torus or extruded square rims, bridge, lenses and temples. Finish, style and scale update the geometry/material. An optional camera loop is throttled and never runs overlapping inference; it stops when hidden. Camera permission is requested only after the visitor clicks Start camera. Export composites the photo and renderer. Saved sessions contain only design settings, not images or biometrics.

## What to explain in an interview

Explain coordinate systems (natural image, inference canvas, CSS viewport and 3D scene), letterbox offsets, head roll versus yaw, material disposal, WebGL lifecycle and why camera inference must be throttled. A unit test checks eye alignment math, but visual alignment must also be tested on consented photos.

This is a visual product preview, not calibrated prescription or physical sizing. It has no face occlusion mesh, exact camera calibration or catalog integration. Strong pose changes, low light and existing glasses can affect alignment. No commercial conversion uplift or measurement accuracy is claimed.

## Evaluation plan

Use a consented diverse portrait set with manual eye annotations and measure alignment pixel error normalized by eye span; include head rotations and difficult lighting. Measure inference/renderer latency on mobile devices and inspect memory over repeated style changes. Future work: occlusion, pose smoothing in camera mode, calibrated sizing and licensed product assets.


# RelayOps

## Working pipeline

A 24 by 24 synthetic road graph supports blocked cells, a depot and up to 20 deliveries with demand and priority. A* uses Manhattan distance and four-neighbor moves to find shortest paths around obstacles. A greedy dispatch heuristic selects reachable jobs by priority per travel distance, respects vehicle capacity, returns each trip to the depot and explicitly reports unserved jobs.

The canvas displays actual computed paths. Change closures, depot, capacity or a CSV manifest and replan. The dashboard compares route cost with an unblocked-network baseline; the heuristic can choose a different order, so this is not a proof of optimization quality. Export and database snapshots contain the complete synthetic scenario.

## What to explain in an interview

Explain admissibility of Manhattan distance for a four-neighbor unit-cost grid, why the shortest path between stops does not solve global vehicle routing, and why greedy priority/distance is a heuristic. Explain complexity, capacity feasibility, unreachable nodes and why each route must return home.

This is original application algorithm code, not a municipal deployment or emergency dispatch system. No real travel-time, traffic API or optimality guarantee is included. Test cases cover obstacles, unreachable nodes, capacity and depot return. Empty CSV fields and duplicate/blocked delivery positions are rejected.

## Evaluation plan

Generate reproducible seeded scenarios and compare delivery rate, route length and priority-weighted lateness with nearest-neighbor and OR-Tools baselines. Future work: time windows, multi-depot fleets, real road-network import and measured optimality gaps. Keep live emergency or customer data outside this demo.
