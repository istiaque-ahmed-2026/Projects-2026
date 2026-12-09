# Investigating Salary Patterns Through Exploratory Data Analysis

Sixth-semester academic group research in Statistics and Data Analysis at ULAB. The study asks how recorded annual pay varies with role, experience, employer size and work arrangement, and how much the answer depends on the salary measure or preprocessing choice.

[Portfolio case study](https://istiaque-ahmed-portfolio.vercel.app/research/ai-job-salary-analysis) · [Executed notebook](notebooks/AI-Job-Salary-Analysis.ipynb) · [All 18 original figures and findings](findings/RESEARCH-FINDINGS.md)

## Dataset and findings

The Kaggle input contains 151,445 observations, 11 attributes and no missing values, covering 2020–2025. The mean USD salary is $157,527.46 and the median is $146,100 (cells 6 and 9). Both yearly series rise from 2021 to 2024 before dipping in the available 2025 data.

![Annual mean and median salary in USD](visualizations/yearly-salary-trend.png)

Mean annual pay was $159,383 for on-site records, $81,712 for hybrid and $151,286 for fully remote. These groups can differ in role, location and experience.

![Mean annual salary by remote ratio](visualizations/salary-by-work-arrangement.png)

Data Scientist led with 18,751 records, followed by Software Engineer with 16,948 and Data Engineer with 16,352. The 20 bars count observations in this sample.

![Top 20 roles by record count](visualizations/top-job-titles.png)

## Method and limitations

Python, Pandas, NumPy, Matplotlib and Seaborn were used in Kaggle. First-pass IQR filtering retained 115,591 rows. Applying the rule to year and remote ratio can remove valid observations. The salary comparisons above use original records. The exact CSV version is unavailable for an independent rerun. These historical group comparisons do not establish causality or population-wide pay rates.

[Dataset identity and licensing](dataset/SOURCE.md) · [Methodology and local setup](methodology/DATA-PREPROCESSING.md) · [Chart provenance and checksums](source-manifest.json)

## Contribution

The group report credits Istiaque Ahmed Rohit with charts and visual comparisons of salary ranges and job titles. The group shared responsibility for the wider study and report. [Academic report overview](https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-06/Course-Unverified/Statistics-and-Data-Analysis/Group-Project/Salary-Patterns-Group-Report-Overview.txt)
