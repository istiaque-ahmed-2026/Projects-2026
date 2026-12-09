# Investigating Salary Patterns Through Exploratory Data Analysis

Academic group research · Statistics and Data Analysis · Semester 06 (course code unverified)

## Overview
An exploratory study of AI and data science compensation using a Kaggle salary dataset and Python. The original notebook loads `salaries.csv` from `/kaggle/input/ai-job/`. Kaggle metadata identifies dataset ID 8087334 and version ID 12791396; the exact public slug and redistribution license remain unverified.

## Findings from saved notebook outputs
- 151,445 records, 11 columns, work years 2020–2025.
- Zero missing values across all columns.
- Mean salary in USD: $157,527.46; median: $146,100.
- First-pass IQR filtering retained 115,591 records and excluded 35,854 (23.67%).
- Saved annual salary chart shows an increase through 2024 followed by a decline in 2025. This is descriptive, not a forecast.

## Dataset and methodology
Python, Pandas, NumPy, Matplotlib and Seaborn. The notebook checks descriptive statistics, missing values, box plots and IQR bounds across numeric columns. It also compares job titles, experience, remote arrangements, company sizes, annual salary and correlations. Most salary charts use the original dataset rather than the filtered copy. Filtering year and remote ratio can introduce selection bias; mixed-currency raw salaries should not be compared without normalization. The iterative filtering experiment is separate from the first-pass count.

## Reproduction
Obtain the exact original CSV version from Kaggle and run the notebook in a fresh Python environment with pandas, numpy, matplotlib and seaborn. Use the salary_in_usd field for comparisons. The archived notebook has an execution error in one sample cell; rerun from the beginning. Raw CSV is not redistributed. No new full dataset execution, predictive model training or future forecast has been verified.

## Contribution and status
Academic group report; the archived contribution section credits Istiaque Ahmed Rohit with salary-range and job-title charts and visual comparisons. Not a published paper or thesis.

[Academic report summary](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-06/Course-Unverified/Statistics-and-Data-Analysis/Group-Project/Salary-Patterns-Group-Report-Overview.txt) · [Academic dataset source records](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-06/SOURCE-CREDITS.md)

Original notebook outputs are the source for these figures. Full original charts and notebook release remain pending until their bytes can be transferred.
