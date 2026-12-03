# FinSight-AI- An AI-Powered Financial Intelligence System


An end-to-end financial intelligence platform that combines **statistical anomaly detection, local LLM-powered investigation, a web application, and interactive Power BI dashboards** to help businesses monitor financial performance and investigate unusual financial movements.

FinSight AI transforms raw financial data into actionable insights by identifying anomalies, generating contextual investigative questions, and providing interactive visualizations for financial analysis.



---

## Project Overview

Financial data often contains unexpected fluctuations that may go unnoticed during routine reporting. Traditional dashboards help monitor performance but may not provide sufficient context to investigate unusual movements.

FinSight AI addresses this challenge through three integrated components:

1. **AI-Powered Anomaly Detection:** Identifies unusual financial movements using statistical techniques.
2. **LLM-Powered Investigation:** Uses a locally hosted Llama 3.2 model to generate contextual questions for investigating detected anomalies.
3. **Financial Analytics Dashboard:** Provides interactive financial performance monitoring and visualization through Power BI, supported by a web application.

## Key Features

- Automated ingestion and analysis of monthly financial data.
- Month-over-Month (MoM) and Day-to-Date (DTD) anomaly detection.
- Statistical anomaly detection using Z-score and Interquartile Range (IQR).
- AI-generated investigative questions using Llama 3.2.
- Local LLM inference through Ollama for privacy-focused processing.
- Interactive web application for financial anomaly exploration.
- Power BI dashboards for financial performance monitoring and analysis.

## System Architecture

The platform follows an integrated architecture connecting financial data processing, anomaly detection, AI-assisted investigation, and visualization.

```text
             Financial Data
                    |
                    v
           Data Ingestion
                    |
                    v
        Data Processing & Analysis
                    |
                    v
          Anomaly Detection
             /         \
            v           v
         Z-Score       IQR
            \           /
             v         v
          Detected Anomalies
                    |
                    v
          Local LLM (Llama 3.2)
             via Ollama
                    |
                    v
       Contextual Investigative
               Questions
                    |
          +---------+---------+
          |                   |
          v                   v
     Web Application     Power BI
     (FastAPI/React)     Dashboard
          |                   |
          v                   v
     Anomaly Review      Financial
     & Investigation     Visualization
```

## 1. Statistical Anomaly Detection

Implemented a statistical anomaly detection pipeline to identify unusual movements in financial data.

**Techniques Used:**

- **Z-score:** Identifies observations that deviate significantly from the mean.
- **Interquartile Range (IQR):** Detects outliers based on the distribution of financial values.

**Analysis Dimensions:**

- Month-over-Month (MoM): Identifies unusual changes between monthly financial periods.
- Day-to-Date (DTD): Monitors unusual financial movements within the selected reporting period.

The detected anomalies are passed to the AI investigation component for further analysis.

## 2. AI-Powered Financial Investigation

Integrated **Llama 3.2** through **Ollama** to generate contextual investigative questions based on detected financial anomalies.

Rather than simply flagging unusual values, the system uses an LLM to help financial reviewers explore potential reasons behind the identified movements.

**Implementation Highlights:**

- Local LLM inference using Ollama.
- Context-aware prompt engineering.
- Automated generation of investigative questions for detected anomalies.
- Privacy-first architecture without external LLM API calls.
- No per-request API costs for local inference.

**Results:**

- 16 detected anomalies.
- 96 contextual investigative questions generated.
- 6 investigative questions generated per anomaly.

The generated questions support deeper financial reviews and help users explore possible root causes.

## 3. Web Application

Developed a web application to bring the financial intelligence workflow together, providing an interface for interacting with financial analytics and anomaly investigation results.

**Technology Stack:**

- Frontend: React.js
- Backend: FastAPI
- Database: MySQL
- AI Integration: Llama 3.2 via Ollama

**Core Functionality:**

- Financial analytics dashboard integration.
- Anomaly exploration and review.
- Display of AI-generated investigative questions.
- Backend API integration for anomaly-related operations.
- Storage and retrieval of anomaly and investigation data.

## 4. Email Notification System

Implemented a status-based email notification feature within the web application, allowing users to send email updates for financial anomalies based on their workflow status.

**Key Features:**

- Integrated a Send Email option into the anomaly management interface.
- Enabled email notifications for anomalies with **Triggered** and **Completed** statuses.
- Restricted email functionality for anomalies in the **Pending** status.
- Included relevant anomaly information in email notifications, such as the financial indicator and severity.
- Maintained email activity records in the MySQL `email_logs` table.

**Example Email Information:**

| Field | Example |
|---|---|
| Indicator | COGS |
| Severity | CRITICAL |
| Status | Completed |

This functionality supports anomaly communication and keeps relevant stakeholders informed about financial issues and their resolution progress.

**Technology:** React.js | FastAPI | Python | MySQL

## 5. Power BI Financial Dashboard

Developed an interactive Power BI dashboard to visualize financial performance and support business-level analysis.

The dashboard provides a visual layer for understanding financial trends and monitoring key performance indicators.

**Key Capabilities:**

- Financial performance monitoring.
- Interactive KPI visualizations.
- Trend analysis across reporting periods.
- Identification of unusual financial movements.
- Drill-down analysis to support financial review.

<img width="1137" height="637" alt="image" src="https://github.com/user-attachments/assets/bd1578fc-a0f0-4539-9866-41875138a5b6" />

<img width="1141" height="640" alt="image" src="https://github.com/user-attachments/assets/cc1ad6c7-629a-44e7-8b3b-bd570f387188" />

<img width="1126" height="632" alt="image" src="https://github.com/user-attachments/assets/6b355816-5cbe-4729-bb5e-ddb5043254bb" />


## Privacy-First AI Architecture

A key design consideration was protecting sensitive financial information.

Instead of relying on cloud-hosted LLM APIs, FinSight AI uses Llama 3.2 locally through Ollama.

This approach provides:

- Local model inference.
- No external LLM API dependency.
- No external data exposure through the LLM inference workflow.
- Zero per-request LLM API costs.

## Technology Stack

| Component | Technologies |
|---|---|
| Programming Language | Python |
| Anomaly Detection | Z-score, IQR |
| LLM | Llama 3.2 |
| Local LLM Runtime | Ollama |
| Backend | FastAPI |
| Frontend | React.js |
| Database | MySQL |
| Data Visualization | Power BI |
| AI Integration | Prompt Engineering |

## Project Outcomes

| Metric | Result |
|---|---:|
| Anomalies Detected | 16 |
| Investigative Questions Generated | 96 |
| Questions per Anomaly | 6 |
| LLM API Cost | Zero |
| LLM Processing | Local |


### Prerequisites

- Python
- Node.js and npm
- MySQL
- Power BI Desktop
- Ollama


## Project Objective

FinSight AI demonstrates how statistical analysis, locally hosted Large Language Models, web technologies, and business intelligence tools can be combined to build a privacy-focused financial intelligence system.

The goal is not just to identify financial anomalies, but to make financial analysis more investigative, contextual, and actionable.


## 🔗 Related Project

Explore the standalone AI engine responsible for financial anomaly detection and LLM-powered investigative questions using local Llama 3.2.

**[FinSight AI Engine](https://github.com/s-anu/FinSight-AI-Engine)**
