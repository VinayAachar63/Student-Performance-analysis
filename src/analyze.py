"""Student Performance Analysis Pipeline.

Supports CSV (.csv) and Excel (.xlsx, .xls) student examination marks files.
Performs data cleaning, dynamic subject detection, exploratory data analysis
(EDA), cleaned data export, and Seaborn chart generation.
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
os.environ.setdefault("MPLCONFIGDIR", str(ROOT_DIR / ".mplconfig"))

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import seaborn as sns

DEFAULT_MAX_MARKS = 100.0
DERIVED_COLUMN_NAMES = {
    "total",
    "total_marks",
    "total marks",
    "average",
    "average_marks",
    "average marks",
    "avg",
    "percentage",
    "percent",
    "pct",
    "grade",
    "performance_tier",
    "performance tier",
    "status",
    "rank",
    "s.no",
    "sno",
    "sl.no",
    "serial",
}


def assign_grade(percentage: float) -> str:
    """Map an overall percentage score to a standard letter grade."""
    if percentage >= 90:
        return "A+"
    if percentage >= 80:
        return "A"
    if percentage >= 70:
        return "B+"
    if percentage >= 60:
        return "B"
    if percentage >= 50:
        return "C"
    if percentage >= 40:
        return "D"
    return "Needs Improvement"


def assign_performance_tier(percentage: float) -> str:
    """Categorize student performance for dashboard filtering."""
    if percentage >= 85:
        return "Top Performer"
    if percentage >= 65:
        return "Proficient"
    if percentage >= 50:
        return "Developing"
    return "Needs Improvement"


def load_marks_file(file_path: Path, sheet_name: str | int | None = 0) -> pd.DataFrame:
    """Load student marks from a CSV or Excel (.xlsx/.xls) file."""
    suffix = file_path.suffix.lower()
    if suffix == ".csv":
        return pd.read_csv(file_path)
    if suffix in {".xlsx", ".xls"}:
        return pd.read_excel(file_path, sheet_name=sheet_name)
    raise ValueError(f"Unsupported file format '{suffix}'. Use .csv, .xlsx, or .xls.")


def _find_matching_column(columns: list[str], candidates: list[str]) -> str | None:
    lower_map = {col.strip().lower(): col for col in columns}
    for cand in candidates:
        if cand in lower_map:
            return lower_map[cand]
    return None


def detect_schema(df: pd.DataFrame) -> tuple[str | None, str, str | None, list[str]]:
    """Detect ID, Name, Section, and numeric subject columns from an arbitrary sheet."""
    columns = [str(c).strip() for c in df.columns]
    id_col = _find_matching_column(
        columns, ["student_id", "student id", "id", "roll_no", "roll no", "roll_number", "usn", "reg_no"]
    )
    name_col = _find_matching_column(
        columns, ["student_name", "student name", "student", "name", "full_name", "full name"]
    )
    if name_col is None:
        raise ValueError(
            "Could not find a student name column. Include a column named 'Student_Name', 'Student', or 'Name'."
        )
    section_col = _find_matching_column(columns, ["section", "class", "division", "batch", "group"])

    excluded = {c for c in [id_col, name_col, section_col] if c is not None}
    subject_cols: list[str] = []
    for col in columns:
        if col in excluded or col.lower() in DERIVED_COLUMN_NAMES:
            continue
        coerced = pd.to_numeric(df[col], errors="coerce")
        if coerced.notna().sum() > 0:
            subject_cols.append(col)

    if not subject_cols:
        raise ValueError("No numeric subject marks columns found in the input file.")

    return id_col, name_col, section_col, subject_cols


def clean_student_data(
    raw_df: pd.DataFrame, max_marks: float = DEFAULT_MAX_MARKS
) -> tuple[pd.DataFrame, list[str], dict[str, Any]]:
    """Clean raw student marks data and return the cleaned DataFrame, subjects, and audit log."""
    df = raw_df.copy()
    df.columns = [str(c).strip() for c in df.columns]
    df = df.dropna(how="all").reset_index(drop=True)
    initial_rows = len(df)
    cleaning_actions: list[str] = []

    id_col, name_col, section_col, subjects = detect_schema(df)

    # Normalize ID, Name, Section into standard columns
    if id_col is None:
        df["Student_ID"] = [f"STU{str(i + 1).zfill(3)}" for i in range(len(df))]
        cleaning_actions.append("Generated sequential Student_ID values because no ID column was present.")
    else:
        df["Student_ID"] = df[id_col].astype(str).str.strip().str.upper()

    raw_names = df[name_col].astype(str)
    trimmed_names = int((raw_names != raw_names.str.strip()).sum())
    df["Student_Name"] = raw_names.str.strip().str.title()

    if section_col is None:
        df["Section"] = "A"
        normalized_sections = 0
    else:
        raw_sec = df[section_col].fillna("A").astype(str)
        normalized_sections = int((raw_sec != raw_sec.str.strip().str.upper()).sum())
        df["Section"] = raw_sec.str.strip().str.upper()

    if trimmed_names > 0 or normalized_sections > 0:
        cleaning_actions.append(
            f"Standardized formatting on {trimmed_names} student name(s) and {normalized_sections} section label(s)."
        )

    # Remove duplicate records
    duplicate_count = int(df.duplicated(subset=["Student_ID"]).sum())
    if duplicate_count > 0:
        df = df.drop_duplicates(subset=["Student_ID"], keep="first").reset_index(drop=True)
        cleaning_actions.append(f"Removed {duplicate_count} duplicate record(s) based on Student_ID.")

    # Validate numeric ranges (0 to max_marks) before imputation
    out_of_range_fixes = 0
    negative_fixes = 0
    for subject in subjects:
        df[subject] = pd.to_numeric(df[subject], errors="coerce")

        above_mask = df[subject] > max_marks
        if above_mask.any():
            out_of_range_fixes += int(above_mask.sum())
            df.loc[above_mask, subject] = float(max_marks)

        below_mask = df[subject] < 0
        if below_mask.any():
            negative_fixes += int(below_mask.sum())
            df.loc[below_mask, subject] = np.nan

    if out_of_range_fixes > 0:
        cleaning_actions.append(
            f"Capped {out_of_range_fixes} out-of-range score(s) above {max_marks:g} to {max_marks:g}."
        )
    if negative_fixes > 0:
        cleaning_actions.append(
            f"Flagged {negative_fixes} negative invalid mark(s) as missing for median imputation."
        )

    missing_before = int(df[subjects].isna().sum().sum())
    if missing_before > 0:
        imputed_details: list[str] = []
        for subject in subjects:
            missing_mask = df[subject].isna()
            if missing_mask.any():
                median_val = round(float(df[subject].median()), 1) if df[subject].notna().any() else 0.0
                df.loc[missing_mask, subject] = median_val
                imputed_details.append(f"{subject} (median={median_val})")
        cleaning_actions.append(
            f"Imputed {missing_before} missing/invalid mark(s) using subject medians: {', '.join(imputed_details)}."
        )

    for subject in subjects:
        df[subject] = df[subject].round(1)

    total_max = max_marks * len(subjects)
    df["Total_Marks"] = df[subjects].sum(axis=1).round(1)
    df["Average_Marks"] = df[subjects].mean(axis=1).round(2)
    df["Percentage"] = ((df["Total_Marks"] / total_max) * 100).round(2)
    df["Grade"] = df["Percentage"].apply(assign_grade)
    df["Performance_Tier"] = df["Percentage"].apply(assign_performance_tier)

    ordered_cols = [
        "Student_ID",
        "Student_Name",
        "Section",
        *subjects,
        "Total_Marks",
        "Average_Marks",
        "Percentage",
        "Grade",
        "Performance_Tier",
    ]
    df = df[ordered_cols]

    cleaning_report = {
        "initial_rows": initial_rows,
        "final_rows": len(df),
        "duplicates_removed": duplicate_count,
        "missing_or_invalid_imputed": missing_before,
        "out_of_range_capped": out_of_range_fixes,
        "detected_subjects": subjects,
        "actions": cleaning_actions or ["Dataset already clean — no anomalies detected."],
    }
    return df, subjects, cleaning_report


def compute_eda_summary(
    df: pd.DataFrame, subjects: list[str], cleaning_report: dict[str, Any], max_marks: float = DEFAULT_MAX_MARKS
) -> dict[str, Any]:
    """Compute descriptive statistics, rankings, and correlations."""
    pass_threshold = max_marks * 0.5
    total_max = max_marks * len(subjects)
    subject_stats: list[dict[str, Any]] = []

    for subject in subjects:
        series = df[subject]
        pass_rate = float((series >= pass_threshold).mean() * 100)
        subject_stats.append(
            {
                "subject": subject,
                "average": round(float(series.mean()), 2),
                "median": round(float(series.median()), 2),
                "min": round(float(series.min()), 2),
                "max": round(float(series.max()), 2),
                "std": round(float(series.std(ddof=1)) if len(series) > 1 else 0.0, 2),
                "pass_rate": round(pass_rate, 1),
            }
        )

    highest_subject = max(subject_stats, key=lambda x: x["average"])
    lowest_subject = min(subject_stats, key=lambda x: x["average"])

    sorted_desc = df.sort_values(by=["Total_Marks", "Average_Marks"], ascending=[False, False])
    sorted_asc = df.sort_values(by=["Total_Marks", "Average_Marks"], ascending=[True, True])

    cols_to_export = ["Student_ID", "Student_Name", "Section", *subjects, "Total_Marks", "Average_Marks", "Percentage", "Grade"]
    top_students = sorted_desc.head(5)[cols_to_export].to_dict(orient="records")
    low_students = sorted_asc.head(5)[cols_to_export].to_dict(orient="records")

    corr_df = df[subjects].corr().fillna(0.0).round(3)
    correlation_matrix = {
        row: {col: float(corr_df.loc[row, col]) for col in subjects} for row in subjects
    }

    return {
        "kpis": {
            "total_students": int(len(df)),
            "total_max_marks": total_max,
            "class_average_marks": round(float(df["Average_Marks"].mean()), 2),
            "class_average_percentage": round(float(df["Percentage"].mean()), 2),
            "pass_rate": round(float((df["Percentage"] >= 50).mean() * 100), 1),
            "top_performer": top_students[0],
            "lowest_performer": low_students[0],
            "highest_subject": highest_subject,
            "lowest_subject": lowest_subject,
        },
        "cleaning_report": cleaning_report,
        "subject_stats": subject_stats,
        "correlation_matrix": correlation_matrix,
        "top_students": top_students,
        "low_students": low_students,
        "students": df.to_dict(orient="records"),
    }


def generate_seaborn_charts(
    df: pd.DataFrame, subjects: list[str], out_dir: Path, max_marks: float = DEFAULT_MAX_MARKS
) -> list[Path]:
    """Create and save Seaborn visualizations for the supplied student dataset."""
    sns.set_theme(style="whitegrid", context="notebook", font_scale=1.05)
    out_dir.mkdir(parents=True, exist_ok=True)
    generated: list[Path] = []

    def save_fig(fig: plt.Figure, filename: str) -> None:
        target = out_dir / filename
        fig.savefig(target, dpi=200, bbox_inches="tight", facecolor="white")
        plt.close(fig)
        generated.append(target)

    # 1. Bar Chart: Average Marks Across Subjects
    subject_means = df[subjects].mean().reset_index()
    subject_means.columns = ["Subject", "Average_Marks"]
    fig, ax = plt.subplots(figsize=(8.5, 5.2))
    bars = sns.barplot(data=subject_means, x="Subject", y="Average_Marks", hue="Subject", legend=False, ax=ax)
    ax.set_title("Average Marks Across Subjects", fontsize=14, fontweight="bold", pad=14)
    ax.set_ylim(0, max_marks * 1.08)
    for container in bars.containers:
        ax.bar_label(container, fmt="%.1f", padding=4, fontsize=10, fontweight="bold")
    sns.despine(left=True)
    save_fig(fig, "subject_averages_bar.png")

    # 2. Histogram: Distribution of Student Percentages
    fig, ax = plt.subplots(figsize=(8.5, 5.2))
    sns.histplot(data=df, x="Percentage", bins=min(10, max(4, len(df) // 3)), kde=len(df) >= 3, color="#4f46e5", ax=ax)
    mean_pct = float(df["Percentage"].mean())
    ax.axvline(mean_pct, color="#ef4444", linestyle="--", linewidth=2, label=f"Class Mean: {mean_pct:.1f}%")
    ax.set_title("Distribution of Overall Student Percentages", fontsize=14, fontweight="bold", pad=14)
    ax.legend(frameon=True)
    sns.despine(left=True)
    save_fig(fig, "marks_distribution_hist.png")

    # 3. Heatmap: Subject Correlation
    if len(subjects) >= 2 and len(df) >= 2:
        fig, ax = plt.subplots(figsize=(7.2, 5.8))
        sns.heatmap(df[subjects].corr(), annot=True, fmt=".2f", cmap="YlGnBu", linewidths=0.8, square=True, ax=ax)
        ax.set_title("Subject-Wise Marks Correlation Heatmap", fontsize=14, fontweight="bold", pad=14)
        save_fig(fig, "subject_correlation_heatmap.png")

    return generated


def main() -> None:
    parser = argparse.ArgumentParser(description="Analyze student marks from a CSV or Excel file.")
    parser.add_argument("--input", required=True, type=Path, help="Path to .csv, .xlsx, or .xls file.")
    parser.add_argument("--output-dir", default=ROOT_DIR / "outputs", type=Path, help="Directory for cleaned files and charts.")
    parser.add_argument("--sheet", default=0, help="Excel sheet name or 0-based index (default: 0).")
    parser.add_argument("--max-marks", default=DEFAULT_MAX_MARKS, type=float, help="Maximum marks per subject (default: 100).")
    args = parser.parse_args()

    sheet = int(args.sheet) if str(args.sheet).isdigit() else args.sheet
    raw_df = load_marks_file(args.input, sheet_name=sheet)
    cleaned_df, subjects, cleaning_report = clean_student_data(raw_df, max_marks=args.max_marks)
    summary = compute_eda_summary(cleaned_df, subjects, cleaning_report, max_marks=args.max_marks)

    args.output_dir.mkdir(parents=True, exist_ok=True)
    cleaned_csv = args.output_dir / "cleaned_student_marks.csv"
    cleaned_df.to_csv(cleaned_csv, index=False)

    summary_json = args.output_dir / "analysis_summary.json"
    summary_json.write_text(json.dumps(summary, indent=2), encoding="utf-8")

    charts = generate_seaborn_charts(cleaned_df, subjects, args.output_dir / "charts", max_marks=args.max_marks)
    print(f"Analyzed {cleaning_report['final_rows']} students across {len(subjects)} subjects: {', '.join(subjects)}")
    print(f"Saved cleaned CSV: {cleaned_csv}")
    print(f"Saved summary JSON: {summary_json}")
    print(f"Generated {len(charts)} Seaborn chart(s).")


if __name__ == "__main__":
    main()
