# AME-UniPrior — Low-Light Face Detection

**University of Liberal Arts Bangladesh (ULAB) | Academic AI/ML research implementation**

**Primary research:** UniPrior (CVPR 2026) · **Proposed extension:** AME-UniPrior · **Detector:** DSFD · **Benchmark:** DarkFace

[![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/istiaque-ahmed-2026/Projects-2026/blob/main/Low-Light-Face-Detection/notebooks/AME_UniPrior_DarkFace.ipynb)

[Corrected original notebook](notebooks/AME_UniPrior_DarkFace.ipynb) · [Notebook audit](docs/NOTEBOOK-AUDIT.md) · [Primary paper](https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Generalized_Representations_for_Low-Light_Understanding_When_Signal_Constancy_Meets_CVPR_2026_paper.html)

## ১. কেন এই গবেষণা?

কম আলোতে face detection-এর সমস্যা নিয়ে প্রকাশিত UniPrior গবেষণার reproduction এবং তার ওপর adaptive multi-enhancer prediction fusion extension নিয়ে এই কাজটি পরিকল্পিত। শিক্ষার্থীর বর্ণনা অনুযায়ী তিনি নিজে Colab-এ implementation তৈরি ও পরীক্ষা চালিয়ে UniPrior-এর তুলনায় উন্নত ফল পেয়েছিলেন। সেই ফলাফল বর্তমানে সংরক্ষিত notebook-এ নেই; তাই নির্দিষ্ট AME mAP বা উন্নতির পরিমাণ যাচাইকৃত হিসেবে প্রকাশ করা হচ্ছে না।

## ২. গবেষণার উৎস

- Li et al., *Towards Generalized Representations for Low-Light Understanding: When Signal Constancy Meets Semantic Enrichment*, CVPR 2026. [Paper](https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Generalized_Representations_for_Low-Light_Understanding_When_Signal_Constancy_Meets_CVPR_2026_paper.html) · [Official repository](https://github.com/lyf1212/UniPrior)
- HLA-Face and DSFD are secondary face-protocol/architecture references, not the primary method of this project.
- The notebook states that complete official UniPrior face-detection/TTA implementation was unavailable when its specification was prepared (27 August 2026). Its proposed reproduction is separate from the original authors' implementation.

## ৩. Research design and individual contribution

The supplied notebook defines two distinct tracks:

| Track | Methods defined |
| --- | --- |
| R — Reproduction | DSFD; Reproduced UniPrior; Reproduced UniPrior + paper TTA |
| E — Extension | AME-UniPrior; AME-UniPrior + paper-TTA view; AME-UniPrior + Gate-TTA |

The AME design uses the raw image alongside five enhancement branches (EnlightenGAN, URetinex-Net, SCI, Zero-DCE and Zero-DCE++). The notebook defines a source-trained gate and prediction fusion; it specifies WIDER FACE/DarkISP training and source validation, with DarkFace intended for locked final evaluation.

The code also defines provenance checks, dataset manifests, frozen enhancer components, final-test locks, saved-prediction evaluation, seed-level statistics and ablation reporting. These are design/code features, not evidence that the complete pipeline ran successfully.

## ৪. Published benchmark — reference only

Values below are transcribed from the notebook's paper-reference table; they are not the student's results.

| Method | Paper-reported mAP@0.5 (%) |
| --- | ---: |
| DSFD | 16.1 |
| EnlightenGAN + DSFD | 31.3 |
| URetinex-Net + DSFD | 31.4 |
| SCI + DSFD | 34.5 |
| Zero-DCE + DSFD | 41.3 |
| Zero-DCE++ + DSFD | 40.9 |
| UniPrior | 31.3 |
| UniPrior + TTA Enhancer | 33.6 |
| AME-UniPrior (student experiment) | Not recovered / unverified |

No numeric improvement, state-of-the-art claim, or comparison against the paper is asserted. A fair comparison requires the same evaluation protocol, official evaluator, saved predictions and comparable reproduced baselines.

## ৫. Notebook and reproducibility

The corrected original notebook contains 77 cells (47 code, 30 markdown). It has four saved stream outputs, including setup/reference information; all code execution counts are null and no final metric output is embedded.

The saved configuration is smoke mode, with research execution disabled and multiple authentic-component integration hooks unset. The notebook describes a reproduction/extension framework and requires external authorized datasets, checkpoints, authentic components and an official evaluation setup. It is not a verified end-to-end runnable release. No rerun was performed during archival review.

The intended final report path is `reports/final_results.csv` inside the configured project directory. Recovered results, if available, should be audited together with logs, predictions, evaluation protocol and checkpoint/config hashes.

## ৬. Correction and evidence policy

The student identified the previously supplied YOLO notebook as the wrong file on 11 December 2026. Its metrics, chart and implementation details are not evidence for AME-UniPrior and have been withdrawn from this project's active research claims. The corrected source is the supplied AME-UniPrior notebook. The existing university archive and Git history are preserved.

**Status:** Notebook recovered and archived; student-reported improved result, exact metric and independent reproduction pending. Academic implementation, not a peer-reviewed publication.
