from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


# -------------------------
# QUESTIONS
# -------------------------
class AnomalyQuestion(BaseModel):
    id: int
    question_text: str
    question_order: int

    class Config:
        orm_mode = True


# -------------------------
# ANOMALY BASE
# -------------------------
class AnomalyBase(BaseModel):
    indicator: str
    severity: str
    status: str

    anomaly_category: Optional[str]
    period_label: Optional[str]

    change_value: Optional[float]
    previous_value: Optional[float]
    current_value: Optional[float]

    email_recipient: Optional[str]
    email_sent: Optional[bool]


# -------------------------
# FULL ANOMALY RESPONSE
# -------------------------
class Anomaly(AnomalyBase):
    id: int
    created_at: datetime
    updated_at: datetime

    questions: List[AnomalyQuestion] = []

    class Config:
        orm_mode = True