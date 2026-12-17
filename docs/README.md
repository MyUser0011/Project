# CT Trial QC Workbench

Synthetic training project only. Do not use for clinical care or a real trial.

Run `npm install`, then `npm run qc`. The build script runs QC before `next build`, so output appears in Vercel Build Logs.

The baseline intentionally contains faults. Inspect `data/segmentation_cases.json` for synthetic 2D binary masks and per-case pixel spacing; these are teaching fixtures, not DICOM images.

The starter is a deliberately incomplete scaffold: implement the metadata-aware geometry/HU calculations, seeded segmentation and RECIST logic, then add assertions to `scripts/run-qc.js`. Do not claim a requirement passed until the Preview Build Logs demonstrate it.
