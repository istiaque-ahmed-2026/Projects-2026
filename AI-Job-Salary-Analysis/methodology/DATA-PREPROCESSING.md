# Data preparation and reproduction

The study moved from dataset collection and inspection through missing-value checks, outlier detection, preprocessing, exploratory comparisons, visualization, interpretation and the group report.

Cell 16 computes Q1 and Q3 for each original numerical column. IQR = Q3 − Q1. It retains rows within the inclusive interval [Q1 − 1.5 × IQR, Q3 + 1.5 × IQR] for **all four** fields: year, raw salary, USD salary and remote ratio. Of 151,445 rows, 115,591 remain (76.33%) and 35,854 are excluded (23.67%). Valid years and working arrangements can be lost. Raw salaries also combine currencies.

Cell 19 starts again with a copy of the original. Within each field, it recomputes bounds and replaces flagged values with the median of the in-bound values until none remain. Cells 21 and 23 describe that experiment. Cells 25–35 use the original observations, and cell 36 reloads the CSV.

## Reproduction

1. Obtain the exact Kaggle input listed in [the source record](../dataset/SOURCE.md). Matching the filename alone is insufficient.
2. Open [the notebook](../notebooks/AI-Job-Salary-Analysis.ipynb) in Kaggle with that input mounted, or install the packages with `python -m pip install -r requirements.txt` from the project directory and launch `jupyter lab`. On a local copy, update the CSV path in cells 2 and 36.
3. Restart the Python kernel and run the cells in order. Compare cells 6, 9 and 16 with the published summary, then compare the chart labels. The historical notebook has a saved NameError in cell 4. Its outputs do not document one uninterrupted run.
4. Record the CSV checksum and package versions alongside any independent rerun. The saved environment identifies Python 3.11.13 but does not pin the plotting libraries. Independent reproduction is pending.
