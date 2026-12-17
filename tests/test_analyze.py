"""Unit tests for CSV and Excel Student Performance Analysis pipeline."""

from pathlib import Path
import sys
import tempfile
import unittest

import pandas as pd

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT_DIR / "src"))

from analyze import clean_student_data, compute_eda_summary, load_marks_file  # noqa: E402


class TestStudentPerformancePipeline(unittest.TestCase):
    def _sample_dataframe(self) -> pd.DataFrame:
        return pd.DataFrame(
            [
                {"Student_ID": "STU001", "Student_Name": "Rahul", "Section": "A", "Python": 85, "Maths": 90, "Science": 78, "English": 88},
                {"Student_ID": "STU002", "Student_Name": "Priya", "Section": "A", "Python": 92, "Maths": 95, "Science": 89, "English": 91},
                {"Student_ID": "STU002", "Student_Name": "Priya", "Section": "A", "Python": 92, "Maths": 95, "Science": 89, "English": 91},
                {"Student_ID": "STU003", "Student_Name": "  Aman ", "Section": "b", "Python": 65, "Maths": None, "Science": 75, "English": 68},
                {"Student_ID": "STU004", "Student_Name": "Sneha", "Section": "A", "Python": 88, "Maths": 108, "Science": 91, "English": 85},
                {"Student_ID": "STU005", "Student_Name": "Arjun", "Section": "B", "Python": -4, "Maths": 68, "Science": 80, "English": 75},
            ]
        )

    def test_csv_and_excel_loading_and_cleaning(self) -> None:
        df_in = self._sample_dataframe()
        with tempfile.TemporaryDirectory() as tmpdir:
            tmp = Path(tmpdir)
            csv_path = tmp / "students.csv"
            xlsx_path = tmp / "students.xlsx"
            df_in.to_csv(csv_path, index=False)
            df_in.to_excel(xlsx_path, index=False)

            for path in (csv_path, xlsx_path):
                loaded = load_marks_file(path)
                cleaned, subjects, report = clean_student_data(loaded)
                self.assertEqual(subjects, ["Python", "Maths", "Science", "English"])
                self.assertEqual(report["duplicates_removed"], 1)
                self.assertEqual(report["out_of_range_capped"], 1)
                self.assertEqual(report["missing_or_invalid_imputed"], 2)
                self.assertEqual(len(cleaned), 5)

                summary = compute_eda_summary(cleaned, subjects, report)
                self.assertEqual(summary["kpis"]["top_performer"]["Student_Name"], "Priya")


if __name__ == "__main__":
    unittest.main()
