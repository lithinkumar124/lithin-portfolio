# Third-party models, data and libraries

The application workflows were assembled for Pulla Lithin Kumar with AI-assisted development. Pretrained models, datasets and libraries belong to their upstream authors. No original training, measured production accuracy, municipal deployment or commercial customer is claimed.

- RoadWatch uses Tamer1020/road-damage-detection v0.1.0 (https://github.com/Tamer1020/road-damage-detection). Its repository code is MIT; its exported weights derive from Ultralytics YOLOv8n and retain the applicable upstream model terms, including AGPL-3.0. Source: https://github.com/ultralytics/ultralytics. Weight download SHA-256: d898d2d4860ab44949276d50f01610f350244d378042659072b4110cd9d677da. The weights are downloaded unchanged and are not represented as trained by Lithin.
- Road sample Czech_000047 is from RDD2022 by Arya et al., retrieved from the upstream demonstration inputs. Dataset: https://figshare.com/articles/dataset/RDD2022/21431547, CC BY 4.0: https://creativecommons.org/licenses/by/4.0/. Sample is unchanged. Sample SHA-256: 75b16ecf806f44043a0627d1329751a6d5756948aa9c79fe8e722ce802229938.
- AccessLens OCR uses Tesseract.js 5.1.1, Apache-2.0: https://github.com/naptha/tesseract.js. Object detection uses TensorFlow.js COCO-SSD lite_mobilenet_v2, Apache-2.0: https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd. The station sign is an app-generated synthetic OCR input, not a prerecorded model result.
- FitMirror uses TensorFlow.js face-landmarks-detection 1.0.6 and face-detection 1.0.3 / MediaPipe FaceMesh, Apache-2.0: https://github.com/tensorflow/tfjs-models/tree/master/face-landmarks-detection. Its eyewear geometry is procedural application code, not a copied commercial catalog.
- TensorFlow.js 4.22.0, Apache-2.0: https://github.com/tensorflow/tfjs.
- ONNX Runtime Web 1.20.1, MIT, Microsoft Corporation: https://github.com/microsoft/onnxruntime. Runtime license: https://github.com/microsoft/onnxruntime/blob/main/LICENSE.
- Three.js r170, MIT: https://github.com/mrdoob/three.js. html2canvas 1.4.1, MIT: https://github.com/niklasvh/html2canvas.
- Google Fonts: DM Sans (SIL OFL), Space Grotesk (SIL OFL), and existing portfolio fonts retain their respective upstream licenses. Fonts are served by Google Fonts and may be replaced with system fonts if the network is unavailable.

Included license texts are in licenses/. Model downloads and CDN dependencies remain subject to upstream availability and licenses. Personal photographs, resume and identity content are excluded from the source-code license; permission is required to reuse them.
