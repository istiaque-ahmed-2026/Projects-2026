# Original Colab notebook audit

Source: student-supplied LowLight_Face_Detection_Colab.ipynb, received 11 December 2026.

- Original file: 61,491 bytes; 56 cells (27 code, 29 markdown).
- SHA-256: f29ac9c7308e4183c763dba13f1cfccb6fce0f508bda50a910cbea6f7029cff6
- Git blob SHA-1: 1e247bad01520865ffddb5c6fcf4edbbd99e2041
- GitHub readback matched the original Git blob hash.
- Only two cells have saved outputs, both setup/environment logs. No saved final result table, training logs, figures or predictions.
- Tesla T4 GPU; PyTorch 2.11.0+cu128; Ultralytics 8.4.117; Albumentations 2.0.8.
- Seed 42; quick mode defaults to 3 epochs / 10% training data, full mode configured for 40 epochs / 100%. The run mode for the historical reported metrics is unknown.
- The notebook defines five controlled configurations, not five distinct detector families. Adaptive gamma/CLAHE enhancement is a further coded comparison; no saved output establishes its benefit.
- WIDER FACE training and validation are separate from the DarkFace_Train_2021 evaluation dataset in the code. The best model is selected on DARK FACE mAP@0.5, so a separate held-out evaluation is needed for an unbiased final estimate.
- The notebook specifically cautions against comparing to UniPrior's published 33.6 mAP@0.5 without the same official test protocol. HLA-Face was referenced in the earlier academic proposal; neither paper is established as an exact reproduction.
- Archived result values in the README come from the prior experiment review, not from this notebook's saved outputs.
- Static review only. No dataset images, weights, credentials or third-party data added. No independent execution performed.

[Original notebook](../notebooks/LowLight_Face_Detection_Colab.ipynb)
