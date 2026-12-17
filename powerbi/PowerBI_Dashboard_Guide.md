# Power BI Interactive Dashboard Guide

This guide explains how to connect the cleaned dataset (`cleaned_student_marks.csv`) to **Power BI Desktop** to build an interactive academic performance report matching the web dashboard.

## 1. Import Cleaned Data

1. Open **Power BI Desktop**.
2. Click **Get Data -> Text/CSV**.
3. Select `powerbi/cleaned_student_marks.csv` (or download `cleaned_student_marks.csv` directly from the deployed dashboard).
4. Verify in **Power Query Editor** that:
   - `Student_ID`, `Student_Name`, `Section`, `Grade`, `Performance_Tier` are `Text`.
   - `Python`, `Maths`, `Science`, `English`, `Total_Marks`, `Average_Marks`, `Percentage` are `Decimal Number`.
5. Click **Close & Apply**.

## 2. Recommended DAX Measures

Create a `Measures` table or add these measures to `cleaned_student_marks`:

```dax
Total Students = COUNTROWS('cleaned_student_marks')

Class Average % = AVERAGE('cleaned_student_marks'[Percentage])

Average Total Marks = AVERAGE('cleaned_student_marks'[Total_Marks])

Top Student Score = MAX('cleaned_student_marks'[Percentage])

Pass Rate % =
DIVIDE(
    CALCULATE(COUNTROWS('cleaned_student_marks'), 'cleaned_student_marks'[Percentage] >= 50),
    COUNTROWS('cleaned_student_marks'),
    0
) * 100

Python Avg = AVERAGE('cleaned_student_marks'[Python])
Maths Avg = AVERAGE('cleaned_student_marks'[Maths])
Science Avg = AVERAGE('cleaned_student_marks'[Science])
English Avg = AVERAGE('cleaned_student_marks'[English])
```

## 3. Recommended Report Layout

- **Top KPI Row (Card Visuals):**
  - `Total Students`
  - `Class Average %`
  - `Top Student Score`
  - `Pass Rate %`
- **Slicers (Left / Top Filter Bar):**
  - `Section` (A, B, C)
  - `Grade` (A+, A, B+, B, C, D)
  - `Performance_Tier` (Top Performer, Proficient, Developing, Needs Improvement)
- **Visual 1 — Subject-Wise Average (Clustered Column Chart):**
  - Values: `Python Avg`, `Maths Avg`, `Science Avg`, `English Avg`
- **Visual 2 — Student Marks Distribution (Column Chart / Histogram):**
  - Create a bin group on `Percentage` (bin size = 10) on X-axis, `Count of Student_ID` on Y-axis.
- **Visual 3 — Grade Breakdown (Donut Chart):**
  - Legend: `Grade`, Values: `Count of Student_ID`
- **Visual 4 — Top & Low Performing Students (Table / Conditional Formatting Bar Chart):**
  - Columns: `Student_ID`, `Student_Name`, `Section`, `Python`, `Maths`, `Science`, `English`, `Total_Marks`, `Percentage`, `Grade`
  - Apply Data Bars or Background Color conditional formatting on `Percentage`.
