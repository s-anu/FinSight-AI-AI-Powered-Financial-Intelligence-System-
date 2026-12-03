import pandas as pd
from sqlalchemy.orm import Session
from app import models

def load_excel_to_db(file_path: str, db):
    df = pd.read_excel(file_path)

    for _, row in df.iterrows():
        # INSERT INTO anomalies
        anomaly = models.Anomaly(
            indicator=row["Indicator"],
            severity=row["Severity"],
            anomaly_category=row["Anomaly Type"],
            period_label=str(row["Period / Date"]),
            previous_value=float(row["Previous Value"]),
            current_value=float(row["Current Value"]),
            change_value=float(row["Change %"]),
            status="New",
            email_sent=False
        )

        db.add(anomaly)
        db.commit()
        db.refresh(anomaly)

        # INSERT QUESTIONS (Q1–Q6)
        questions = ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6"]

        for i, q in enumerate(questions):
            question_text = row[q]

            if pd.notna(question_text):
                question = models.AnomalyQuestion(
                    anomaly_id=anomaly.id,
                    question_text=question_text,
                    question_order=i + 1
                )
                db.add(question)

        db.commit()