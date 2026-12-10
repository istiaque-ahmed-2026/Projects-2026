# Corrected notebook audit

Source: student-uploaded AME_UniPrior_DarkFace(1).ipynb, 11 December 2026. The student explicitly identified the earlier YOLO notebook as the wrong final source.

- Original bytes: 186638
- SHA-256: 1d6095b293b704793073d5a8eba9231156a2e848565270eff779b6a47ee0645a
- Git blob SHA-1: 0cb3ef66fb562041dcc2f5132bd198ea8eff15be (verified against GitHub readback)
- 77 cells: 47 code, 30 markdown. All 47 execution counts are null; four saved stream outputs contain track definitions, reference table, source status and setup dependency messages, not final metrics.
- RUN_MODE = smoke; EXECUTE_RESEARCH_PHASES = False; authentic component hooks (including DSFD builder and official evaluator) are unset in saved configuration.
- The notebook distinguishes reproduction (Track R) and AME extension (Track E); defines raw plus five enhancement views, source-only gate/fusion training, locked final DarkFace evaluation and saved predictions.
- The paper values 31.3 and 33.6 mAP@0.5 are explicitly reference-only. No saved AME value, comparison, final report, checkpoints or predictions establish the reported improvement.
- The notebook's configured Drive project directory is AME_UniPrior; its intended reports include final_results.csv and definition_of_done.csv. Connected Drive search did not locate the project or final results file. This does not establish that no copy exists.
- No execution or independent reproduction performed. Earlier YOLO metrics are unrelated to the corrected final notebook and must not be attributed to it.
- Preserve Git history; this is a correction to the active research documentation, not a claim of original paper authorship or successful full execution.

[Corrected notebook](../notebooks/AME_UniPrior_DarkFace.ipynb)
