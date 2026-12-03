from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from . import models, database
from .database import engine, SessionLocal,get_db
from datetime import datetime
from typing import List
from .schemas import Anomaly
from fastapi.middleware.cors import CORSMiddleware
from fastapi import HTTPException
from app.excel_loader import load_excel_to_db
from app.email_service import send_real_email
import os



models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all for now
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def root():
    return {"message": "FinSight AI Backend Running"}




@app.get("/anomalies", response_model=List[Anomaly])
def get_anomalies(db: Session = Depends(get_db)):
    return db.query(models.Anomaly).all()


# @app.get("/seed")
# def seed_data(db: Session = Depends(get_db)):
#     # Create anomaly
#     anomaly = models.Anomaly(
#         indicator="Revenue Drop",
#         severity="Critical",
#         anomaly_category="MOM",
#         status="Triggered",
#         period_label="Mar 2026",
#         change_value=-25.5,
#         previous_value=100000,
#         current_value=74500,
#         created_at=datetime.utcnow()
#     )

#     db.add(anomaly)
#     db.commit()
#     db.refresh(anomaly)

#     # Add questions
#     questions = [
#         "What caused the sudden drop in revenue?",
#         "Is this trend consistent across regions?",
#         "Were there any pricing changes?",
#         "Did customer churn increase?",
#         "Any operational disruptions?",
#         "Is this seasonal or unexpected?"
#     ]

#     for i, q in enumerate(questions,start=1):
#         db.add(models.AnomalyQuestion(
#             anomaly_id=anomaly.id,
#             question_text=q,
#             question_order=i
#         ))

#     db.commit()

#     return {"message": "Dummy data inserted"}

# @app.put("/anomalies/{anomaly_id}/status")
# def update_status(anomaly_id: int, status: str, db: Session = Depends(get_db)):
#     anomaly = db.query(models.Anomaly).filter(models.Anomaly.id == anomaly_id).first()

#     if not anomaly:
#         raise HTTPException(status_code=404, detail="Anomaly not found")

#     anomaly.status = status
#     db.commit()
#     db.refresh(anomaly)

#     return {"message": "Status updated"}
# @app.post("/anomalies/{anomaly_id}/send-email")
# def send_email(anomaly_id: int, db: Session = Depends(get_db)):
#     anomaly = db.query(models.Anomaly).filter(models.Anomaly.id == anomaly_id).first()

#     if not anomaly:
#         raise HTTPException(status_code=404, detail="Anomaly not found")

#     # simulate email send
#     email_log = models.EmailLog(
#     anomaly_id=anomaly.id,
#     recipient_email="test@example.com",
#     subject=f"Anomaly Alert: {anomaly.indicator}",
#     status="Sent",
#     sent_at=datetime.utcnow()
#     )

#     anomaly.email_sent = True

#     db.add(email_log)
#     db.commit()

#     return {"message": "Email sent successfully"}



@app.get("/upload-excel")
def upload_excel(db: Session = Depends(get_db)):
    
    file_path = "data/llm_output.xlsx"  

    load_excel_to_db(file_path, db)

    return {"message": "Excel data loaded successfully"}




@app.put("/anomalies/{anomaly_id}/status")
def update_status(anomaly_id: int, status: str, db: Session = Depends(get_db)):
    anomaly = db.query(models.Anomaly).filter(
        models.Anomaly.id == anomaly_id
    ).first()

    if not anomaly:
        raise HTTPException(status_code=404, detail="Anomaly not found")

    anomaly.status = status

    db.commit()
    db.refresh(anomaly)

    return {
        "message": "Status updated successfully",
        "status": anomaly.status
    }

# @app.post("/anomalies/{anomaly_id}/send-email")
# def send_email(anomaly_id: int, db: Session = Depends(get_db)):
#     anomaly = db.query(models.Anomaly).filter(
#         models.Anomaly.id == anomaly_id
#     ).first()

#     if not anomaly:
#         raise HTTPException(status_code=404, detail="Anomaly not found")

#     # Allowed only for Triggered and Completed
#     if anomaly.status not in ["Triggered", "Completed"]:
#         raise HTTPException(
#             status_code=400,
#             detail="Email can only be sent for Triggered or Completed anomalies"
#         )

#     email_log = models.EmailLog(
#         anomaly_id=anomaly.id,
#         recipient_email="your_email@gmail.com",
#         subject=f"Anomaly Alert: {anomaly.indicator}",
#         status="Sent",
#         sent_at=datetime.utcnow()
#     )

#     db.add(email_log)
#     db.commit()

#     return {"message": "Email sent successfully"}


@app.post("/anomalies/{anomaly_id}/send-email")
def send_email(anomaly_id: int, db: Session = Depends(get_db)):
    anomaly = db.query(models.Anomaly).filter(
        models.Anomaly.id == anomaly_id
    ).first()

    if not anomaly:
        raise HTTPException(status_code=404, detail="Anomaly not found")

    if anomaly.status not in ["Triggered", "Completed"]:
        raise HTTPException(
            status_code=400,
            detail="Email allowed only for Triggered or Completed anomalies"
        )

    subject = (
        f"Anomaly Alert: {anomaly.indicator}"
        if anomaly.status == "Triggered"
        else f"Anomaly Resolved: {anomaly.indicator}"
    )

    body = f"""
Indicator: {anomaly.indicator}
Severity: {anomaly.severity}
Status: {anomaly.status}
"""

    send_real_email(subject, body)

    email_log = models.EmailLog(
        anomaly_id=anomaly.id,
        recipient_email=os.getenv("ALERT_RECIPIENT"),
        subject=subject,
        status="Sent",
        sent_at=datetime.utcnow()
    )

    db.add(email_log)

    # Persist workflow changes
    if anomaly.status == "Triggered":
        anomaly.status = "Pending"

    elif anomaly.status == "Completed":
        anomaly.email_sent = True

    db.commit()
    db.refresh(anomaly)

    return {
        "message": "Email sent successfully",
        "new_status": anomaly.status,
        "email_sent": anomaly.email_sent
    }