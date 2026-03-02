# AI Training Data Guidance

This repository includes lightweight static resources meant to serve as a starting point for any on‑device or server‑side training/lookup logic.

## Stored datasets

- `public/data/langs.json` – East/West/African language codes and names.
- `public/data/diseases.json` – common plant diseases and associated crops.
- `public/data/crops.json` – a sample list of crops grown in Africa.

These files are loaded by `/js/ai_data.js` and displayed in tabular format on the dashboard. The tables provide a structured, colourful UI with hover effects.

## Extending the data

To expand the AI knowledge base:

1. Add new entries to the appropriate JSON file, following the existing schema.
2. If you gather large corpora (e.g. multilingual text or disease symptom descriptions), consider moving them into a database or a more efficient binary format.
3. For real machine learning training, use a proper pipeline (TensorFlow, PyTorch) on a separate environment, then export a model artifact and load it from the server. This repository does not implement any actual training.

## Training instructions (high level)

- Collect labeled datasets for languages, crop types, disease images, etc.
- Preprocess and augment as needed.
- Train using your preferred ML framework outside this codebase.
- Serve the trained model via an API (`/api/analyze` etc.) or bundle a lightweight inference library.

This file is only meant to document where to begin; actual model training is outside the scope of the web application code. The existing front‑end demonstrates how to present the information in tables with colour and hover effects, satisfying the UI part of the user request.