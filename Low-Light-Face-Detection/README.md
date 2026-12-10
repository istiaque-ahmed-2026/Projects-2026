# Low-Light Face Detection — Academic AI/ML Experiment

**University of Liberal Arts Bangladesh (ULAB) | AI and Machine Learning | Semester 09 archive**

**Research type:** Paper-inspired computer vision implementation and experimental baseline improvement.

## ১. কেন এই প্রজেক্ট?

কম আলোতে ছবির দৃশ্যমানতা ও facial features দুর্বল হয়ে যায়। এই একাডেমিক কাজের উদ্দেশ্য ছিল প্রকাশিত low-light face detection গবেষণা থেকে ধারণা নিয়ে নিজের পরীক্ষায় একটি lightweight detector-এর ফলাফল উন্নত করা।

## ২. Original research reference

Wang, W., Yang, W., & Liu, J. (2021). HLA-Face: Joint High-Low Adaptation for Low Light Face Detection. *IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*. https://doi.org/10.1109/CVPR46437.2021.01593

[Paper on arXiv](https://arxiv.org/abs/2104.01984) · [Authors' project page](https://daooshee.github.io/HLA-Face-Website/)

The early academic proposal explicitly references HLA-Face. It addresses adaptation from normal-light to low-light imagery. The subsequent student experiment explores a different lightweight detector workflow; it is not established as an exact reproduction of HLA-Face.

## ৩. আমার অবদান

নিজের বর্ণনা অনুযায়ী আমি Google Colab-এ paper-inspired implementation তৈরি করি, মডেল রান করি এবং বিভিন্ন পরিবর্তনের পর নিজের baseline-এর তুলনায় ফলাফল উন্নত করি। এই attribution ১১ ডিসেম্বর ২০২৬-এ শিক্ষার্থীর দেওয়া তথ্যের ভিত্তিতে; মূল Colab notebook পুনরুদ্ধার করা বাকি।

আর্কাইভের প্রাথমিক প্রস্তাবে YOLOv8n, adaptive enhancement ও CBAM বিবেচনা করা হয়েছিল। পরবর্তী experiment record-এ baseline, dark augmentation, P2 detection head, combined variant এবং higher-resolution input-এর পরীক্ষা উল্লেখ আছে। প্রাথমিক প্রস্তাবের সব feature বাস্তবায়িত হয়েছে বলে দাবি করা হচ্ছে না।

## ৪. Recorded experimental results

| Metric | Baseline | Improved recorded endpoint | Absolute change |
| --- | ---: | ---: | ---: |
| Precision | 36.29% | 48.23% | +11.94 percentage points |
| Recall | 11.89% | 19.22% | +7.33 percentage points |
| F1 score | 17.91% | 27.49% | +9.58 percentage points |
| Throughput (FPS) | 354.9 | 129.9 | −225.0 FPS |

![Recorded baseline and improved metrics](assets/results.svg)

ফলাফল থেকে নিজের baseline-এর তুলনায় precision, recall ও F1 বৃদ্ধি পাওয়ার পাশাপাশি inference throughput কমার trade-off দেখা যায়। Relative F1 improvement approximately 53.5%. These values are transcribed from the academic archive, not newly reproduced. They are not comparable evidence of outperforming the published HLA-Face paper.

## ৫. Dataset and evaluation context

The archived experiment discusses WIDER FACE training/validation and held-out DARK FACE evaluation. Exact splits, dataset version, training configuration, thresholds and hardware must be recovered from the original notebook before a reproducibility or cross-paper performance claim can be made.

- [WIDER FACE reference](https://arxiv.org/abs/1511.06523)
- [DARK FACE benchmark information](https://flyywh.github.io/CVPRW2019LowLight/)

No face images, personal records, model weights or identity-recognition data are redistributed. This is a face-localization experiment, not a face recognition or identification project.

## ৬. Local setup and reproducibility

Original Colab notebook, dependencies, trained weights and complete experiment logs were not located in the accessible archive. Accordingly, no executable source, fabricated notebook, setup command or live demo is provided. The next archival step is to recover the original notebook and verify permissions, dataset provenance and experiment settings.

## ৭. Evidence

- [Early proposal: adaptive enhancement and CBAM](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-09/Artificial-Intelligence-and-Machine-Learning/Research/Adaptive-Enhancement-CBAM-Proposal.md)
- [Later experimental record](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-09/Artificial-Intelligence-and-Machine-Learning/Research/Low-Light-Face-Detection-Experiment-Review.md)

**Status:** Student-reported completed academic implementation with archived experiment results; source recovery and independent reproduction pending. Not a peer-reviewed publication or verified state-of-the-art result.
