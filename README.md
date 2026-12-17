# Student Performance Analysis | Adaptive Data Analytics Platform

[![Live on Vercel](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat&logo=vercel)](https://student-performance-analysis-sand.vercel.app)
![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=flat&logo=python&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-Data%20Analysis-150458?style=flat&logo=pandas)
![Seaborn](https://img.shields.io/badge/Seaborn-Visualization-4C72B0?style=flat)
![Power BI](https://img.shields.io/badge/Power%20BI-Ready-F2C811?style=flat&logo=powerbi&logoColor=black)

**Live Application:** https://student-performance-analysis-sand.vercel.app

An end-to-end **Student Performance Analysis** web application and Python analytics toolkit that transforms raw student examination marks from **any Excel (`.xlsx`, `.xls`) or CSV (`.csv`) file** into interactive insights, statistical summaries, and Power BI-ready exports—without modifying the original uploaded data.

---

## Project Objectives

- Analyze students' examination marks across any number of subjects (e.g., Python, Maths, Science, English).
- Adapt automatically to arbitrary uploaded CSV or multi-sheet Excel schemas and score scales (`Auto-Detect`, `100`, `50`, `20`, `10`).
- Preserve source values unchanged while skipping blank/non-numeric entries in statistical calculations.
- Identify top-performing students, students needing improvement, and the highest- and lowest-scoring subjects.
- Visualize academic performance via bar charts, percentage distribution histograms, subject correlation heatmaps, grade breakdowns, and ranking charts.
- Export analyzed datasets directly to **CSV** or **Excel (`.xlsx`)** for **Power BI Desktop** dashboards.

---

## Key Features

- **Upload-First Workflow:** Drag and drop or browse `.xlsx`, `.xls` (multi-sheet selector included), or `.csv` files directly in the browser, or download the built-in sample Excel and CSV datasets from the landing page.
- **Adaptive Schema & Scale Detection:** Automatically detects student name/ID columns, optional grouping columns (`Section`, `Class`, `Department`, `Gender`), numeric subject columns, and the maximum marks per subject.
- **Interactive Power BI-Style Dashboard:** Real-time slicers for grouping column, Grade, Performance Tier, and Student Search, updating all KPI cards, charts, correlation heatmap, leaderboards, and data table dynamically.
- **Python + Pandas + Seaborn CLI (`src/analyze.py`):** Offline Python pipeline that analyzes `.csv`/`.xlsx`/`.xls` files and generates high-DPI Seaborn PNG visualizations (`subject_averages_bar.png`, `marks_distribution_hist.png`, `subject_correlation_heatmap.png`).
- **Power BI Integration Guide:** Includes ready-to-use DAX measures and report layout guidelines in [`powerbi/PowerBI_Dashboard_Guide.md`](powerbi/PowerBI_Dashboard_Guide.md).

---

## Technologies Used

| Technology | Purpose |
|---|---|
| **Python & Pandas** | Exploratory data analysis, schema detection, and statistical summaries |
| **Seaborn & Matplotlib** | Statistical visualizations (bar charts, histograms with KDE, correlation heatmaps) |
| **HTML, CSS, JavaScript (Chart.js & SheetJS)** | Client-side Excel/CSV parsing, adaptive analytics, and interactive web dashboard |
| **Power BI Desktop** | Interactive BI reporting using exported analyzed CSV/Excel files and DAX measures |
| **Vercel** | Production hosting and serverless API endpoint (`/api/summary`) |

---

## Project Structure

```text
student-performance-analysis/
├── api/
│   └── summary.js                       # Vercel Node.js serverless API endpoint
├── notebooks/
│   └── student_performance_eda.ipynb    # Step-by-step Exploratory Data Analysis notebook
├── powerbi/
│   └── PowerBI_Dashboard_Guide.md       # Power BI import steps, DAX measures & layout
├── public/
│   ├── index.html                       # Upload-first interactive dashboard UI
│   ├── styles.css                       # Responsive dashboard styling
│   └── app.js                           # Adaptive Excel/CSV parser & Chart.js engine
├── sample_datasets/
│   ├── student_performance_dataset.csv  # Sample CSV dataset (35 students, varied scores)
│   └── student_performance_dataset.xlsx # Multi-sheet sample Excel workbook
├── src/
│   └── analyze.py                       # Python + Pandas + Seaborn CLI analysis pipeline
├── tests/
│   └── test_analyze.py                  # Unit tests for CSV & Excel analysis
├── package.json
├── requirements.txt
└── vercel.json
```

---

## Running Locally (Python CLI)

```bash
pip install -r requirements.txt
python src/analyze.py --input sample_datasets/student_performance_dataset.xlsx
```

Run unit tests:

```bash
python -m unittest discover -s tests -v
```

---

## Resume Description

**Student Performance Analysis | Data Analytics Project**  
Built and deployed an adaptive student performance analytics platform using Python, Pandas, Seaborn, Power BI, and Vercel. Implemented automatic schema and score-scale detection for uploaded Excel (`.xlsx`/`.xls`) and CSV files, exploratory data analysis, subject-wise comparisons, Pearson correlation heatmaps, and Power BI-ready exports.
