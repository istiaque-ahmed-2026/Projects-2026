# Findings from saved notebook outputs

Cell 6 reports a mean of $157,527.46, median of $146,100, standard deviation of $74,150.77, and range of $15,000 to $800,000. The middle half lies between $105,800 and $198,000.

### Annual salary trend

The mean dipped from 2020 to 2021 while the median rose. Both climbed from 2021 to 2024 and fell in the available 2025 records. The figure has no exact point labels, so annual percentage changes are unavailable.

![Annual salary trend](../visualizations/yearly-salary-trend.png)

Source: cell 29, output 0 (zero-based).

### Salary by experience

Median annual pay rises across entry, mid-level, senior and executive records. The boxes overlap. The chart hides individual fliers while retaining those salaries in its calculations.

![Salary by experience](../visualizations/salary-by-experience.png)

Source: cell 27, output 0 (zero-based).

### Salary by work arrangement

Mean annual pay was $159,383 for on-site records, $81,712 for hybrid and $151,286 for fully remote. These groups can differ in role, location and experience.

![Salary by work arrangement](../visualizations/salary-by-work-arrangement.png)

Source: cell 28, output 0 (zero-based).

### Salary by company size

Large employers averaged $159,340, medium employers $157,582 and small employers $87,835. Read the dollar labels. The wedges express each mean as a percentage of the sum of the three means.

![Salary by company size](../visualizations/salary-by-company-size.png)

Source: cell 33, output 0 (zero-based).

### Most frequent job titles

Data Scientist led with 18,751 records, followed by Software Engineer with 16,948 and Data Engineer with 16,352. The 20 bars count observations in this sample.

![Most frequent job titles](../visualizations/top-job-titles.png)

Source: cell 26, output 0 (zero-based).

### Highest mean salaries by title

Research Team Lead averaged $450,000. The ranking includes the 20 highest title means and allows titles with a single observation. Group sizes are unavailable in the saved chart.

![Highest mean salaries by title](../visualizations/salary-by-job-title.png)

Source: cell 25, output 0 (zero-based).

### Before IQR filtering

The original four numerical fields have different units. Salary in the reported currency mixes currencies. All compensation comparisons on this page use salary_in_usd.

![Before IQR filtering](../visualizations/boxplot-before-cleaning.png)

Source: cell 14, output 0 (zero-based).

### After first-pass IQR filtering

The intersection of four sets of bounds retained 115,591 rows. Filtering year and remote ratio can exclude legitimate categories and change the composition of the sample.

![After first-pass IQR filtering](../visualizations/boxplot-after-cleaning.png)

Source: cell 17, output 0 (zero-based).

### Correlations in the original data

USD salary has a Pearson correlation of 0.02 with year and 0.27 with the integer-coded experience field. This cell regenerates category codes from labels rather than using the explicit experience ordering in cell 35. The coefficients depend on that choice.

![Correlations in the original data](../visualizations/correlation-heatmap.png)

Source: cell 36, output 0 (zero-based).

### Aggregate salary by company size

Medium employers account for 97.3% of summed salaries. A group with more records can have a larger total even when its average is lower.

![Aggregate salary by company size](../visualizations/total-salary-company-size.png)

Source: cell 32, output 0 (zero-based).

### After iterative median replacement

A separate experiment starts from the original data and repeatedly replaces flagged values with the median of the remaining in-bound values.

![After iterative median replacement](../visualizations/boxplot-median-replacement.png)

Source: cell 21, output 0 (zero-based).

### Distribution of work year

Histogram after iterative median replacement.

![Distribution of work year](../visualizations/distribution-work-year.png)

Source: cell 23, output 0 (zero-based).

### Distribution of salary

Histogram after iterative median replacement.

![Distribution of salary](../visualizations/distribution-salary.png)

Source: cell 23, output 1 (zero-based).

### Distribution of salary in usd

Histogram after iterative median replacement.

![Distribution of salary in usd](../visualizations/distribution-salary-in-usd.png)

Source: cell 23, output 2 (zero-based).

### Distribution of remote ratio

Histogram after iterative median replacement.

![Distribution of remote ratio](../visualizations/distribution-remote-ratio.png)

Source: cell 23, output 3 (zero-based).

### Share of recorded pay by experience

Each slice represents a group total and depends on how many observations the group contains.

![Share of recorded pay by experience](../visualizations/experience-total-share.png)

Source: cell 34, output 0 (zero-based).

### Summed pay by experience

The same experience-level totals displayed as horizontal bars.

![Summed pay by experience](../visualizations/experience-total-bars.png)

Source: cell 34, output 1 (zero-based).

### Encoded variable comparisons

Scatterplots with fitted lines use explicit ordinal mappings for experience and company size.

![Encoded variable comparisons](../visualizations/encoded-relationships.png)

Source: cell 35, output 0 (zero-based).
