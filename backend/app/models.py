from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from .database import Base

class Anomaly(Base):
    __tablename__ = "anomalies"

    id = Column(Integer, primary_key=True, index=True)
    indicator = Column(String(255), nullable=False)
    severity = Column(String(50), nullable=False)
    anomaly_category = Column(String(50), nullable=False)   # DTD / MOM
    period_label = Column(String(100), nullable=False)
    change_value = Column(String(50), nullable=False)
    previous_value = Column(String(100), nullable=False)
    current_value = Column(String(100), nullable=False)
    status = Column(String(50), nullable=False, default="Triggered")
    email_recipient = Column(String(255), nullable=True)
    email_sent = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


    questions = relationship("AnomalyQuestion", back_populates="anomaly", cascade="all, delete")
    email_logs = relationship("EmailLog", back_populates="anomaly", cascade="all, delete")


class AnomalyQuestion(Base):
    __tablename__ = "anomaly_questions"

    id = Column(Integer, primary_key=True, index=True)
    anomaly_id = Column(Integer, ForeignKey("anomalies.id", ondelete="CASCADE"), nullable=False)
    question_text = Column(Text, nullable=False)
    question_order = Column(Integer, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    anomaly = relationship("Anomaly", back_populates="questions")

class EmailLog(Base):
    __tablename__ = "email_logs"

    id = Column(Integer, primary_key=True, index=True)
    anomaly_id = Column(Integer, ForeignKey("anomalies.id", ondelete="CASCADE"), nullable=False)
    recipient_email = Column(String(255), nullable=False)
    subject = Column(String(255), nullable=False)
    status = Column(String(50), nullable=False)  # Sent / Failed
    sent_at = Column(DateTime(timezone=True), server_default=func.now())

    anomaly = relationship("Anomaly", back_populates="email_logs")