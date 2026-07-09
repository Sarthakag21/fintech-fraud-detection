# 💳 FinTech Fraud Detection Platform

<p align="center">

![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)
![Azure](https://img.shields.io/badge/Azure-Cloud-blue)
![Databricks](https://img.shields.io/badge/Databricks-Structured%20Streaming-red)
![Delta Lake](https://img.shields.io/badge/Delta-Lake-orange)
![Streamlit](https://img.shields.io/badge/Streamlit-Dashboard-red)
![License](https://img.shields.io/badge/License-MIT-green)

</p>

An end-to-end **Real-Time Fraud Detection Platform** built using **Azure Event Hub, Azure Databricks Structured Streaming, Delta Lake, Azure Data Lake Storage Gen2, Azure Data Factory, Flask API, and Streamlit**.

The project ingests streaming financial transactions, processes them through a Medallion Architecture (Bronze → Silver → Gold), calculates fraud scores using business rules, and visualizes live insights through an interactive dashboard.

---

# 📌 Project Overview

This project demonstrates a production-style Azure Data Engineering pipeline capable of:

- Streaming transaction ingestion
- Real-time ETL processing
- Fraud score calculation
- Interactive fraud monitoring
- Executive KPI reporting
- Incident management
- Downloadable investigation reports

---

# 🏗️ Architecture

<p align="center">

<img width="1536" height="556" alt="architecture-diagram" src="https://github.com/user-attachments/assets/57555da5-cbfe-4573-912d-795ae8883877" />

</p>

---

# 🥇 Medallion Architecture

<p align="center">

<img width="749" height="389" alt="medallion-architecture" src="https://github.com/user-attachments/assets/3286880b-fab9-4b4a-a518-f93c5b00e296" />

</p>

The pipeline follows the Medallion Architecture:

### 🟤 Bronze Layer

- Stores raw streaming transactions
- No transformations
- Delta format
- Supports replay and auditing

### ⚪ Silver Layer

- Cleans incoming data
- Removes duplicates
- Handles null values
- Applies business transformations
- Enriches customer information

### 🟡 Gold Layer

- Calculates fraud scores
- Assigns fraud status
- Generates fraud reasons
- Produces dashboard-ready analytics

---

# ☁️ Azure Services Used

<p align="center">

<img width="784" height="462" alt="azure-services" src="https://github.com/user-attachments/assets/ba94cb16-15cc-4620-a442-903286b13ce5" />

</p>

| Service | Purpose |
|----------|----------|
| Azure Event Hub | Real-time transaction ingestion |
| Azure Databricks | Streaming ETL processing |
| Delta Lake | ACID-compliant storage |
| Azure Data Lake Storage Gen2 | Data Lake |
| Azure Data Factory | Gold data export |
| Flask API | Dashboard REST API |
| Streamlit | Interactive dashboard |

---

# ⚙️ Tech Stack

- Python
- PySpark
- SQL
- Azure Event Hub
- Azure Databricks
- Structured Streaming
- Delta Lake
- Azure Data Lake Storage Gen2
- Azure Data Factory
- Flask
- Streamlit
- Plotly

---

# 🔄 End-to-End Data Flow

```
Web Application
        │
        ▼
Azure Event Hub
        │
        ▼
Azure Databricks
Structured Streaming
        │
        ▼
Bronze Layer
        │
        ▼
Silver Layer
        │
        ▼
Gold Layer
        │
        ▼
Azure Data Factory
        │
        ▼
Dashboard Storage
        │
        ▼
Flask REST API
        │
        ▼
Streamlit Dashboard
```

---

# 🚨 Fraud Detection Logic

Fraud score is calculated using business rules.

| Rule | Score |
|------|-------|
| Amount > 3 × Average Spend | +40 |
| Customer Risk Score > 80 | +30 |
| High Risk Customer | +20 |
| Transaction From Different City | +10 |

### Fraud Categories

| Score | Status |
|-------|---------|
| 0–29 | LOW RISK |
| 30–60 | MEDIUM RISK |
| >60 | HIGH RISK |

---

# 📊 Dashboard Features

### Executive KPI Dashboard

- Total Transactions
- Fraud Alerts
- Total Amount Processed
- Average Risk Score
- Highest Transaction
- Top Merchant
- Top City
- Most Used Payment Mode

---

### 🚨 Fraud Incident Center

Displays:

- Highest priority fraud incident
- Fraud reason
- Merchant details
- User information
- Fraud score
- Active high-risk transactions

---

### 📈 Interactive Analytics

- Transactions by City
- Payment Distribution
- Fraud Score Distribution
- Fraud Status Distribution

---

### 📋 Live Transactions

- Search by Transaction ID
- Download CSV Report
- Auto-refresh Dashboard

---

# 📷 Dashboard Preview

## Dashboard

<img width="1917" height="907" alt="01-dashboard-home" src="https://github.com/user-attachments/assets/d6aebeb2-6ce1-4abf-93bf-3a0397f0cd5a" />

---

## Fraud Incident Center

<img width="1530" height="832" alt="02-fraud-incident-center" src="https://github.com/user-attachments/assets/756c2d5e-a259-4878-8c42-bf1a7d7c51d7" />

---

## Active High Risk Transactions

<img width="1492" height="392" alt="03-active-high-risk-transactions" src="https://github.com/user-attachments/assets/cc9d1fe0-9d1b-45e1-a7a9-501c116d877d" />

---

## Analytics Dashboard

<img width="1652" height="862" alt="04-live-dashboard-charts" src="https://github.com/user-attachments/assets/89012458-ee46-456e-ab6f-f81329b7ef08" />

---

## Live Transactions

<img width="1510" height="807" alt="05-live-transactions" src="https://github.com/user-attachments/assets/00a9c400-a43a-4d78-ad2b-aaaa1791a59e" />

---

# 📁 Project Structure

```
fintech-fraud-detection/
│
├── architecture/
├── dashboard/
├── flask-api/
├── notebooks/
├── screenshots/
├── sample-data/
├── requirements.txt
├── README.md
└── LICENSE
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/yourusername/fintech-fraud-detection.git
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Run Flask API

```bash
cd flask-api

python app.py
```

---

## Run Dashboard

```bash
cd dashboard

streamlit run app.py
```

---

# 📌 Key Highlights

✔ Real-Time Streaming Pipeline

✔ Medallion Architecture

✔ Structured Streaming

✔ Delta Lake

✔ Fraud Detection Engine

✔ Azure Cloud Integration

✔ Executive Dashboard

✔ Interactive Analytics

✔ REST API

✔ Production-style Project Structure

---

# 🔮 Future Enhancements

- Machine Learning-based Fraud Detection
- Microsoft Fabric Integration
- Power BI Dashboard
- Email Alerts
- SMS Notifications
- Azure Monitor Integration
- Role-Based Authentication

---

# 👨‍💻 Author

**Sarthak Agarwal**

**Data Engineer**

- LinkedIn: https://linkedin.com/in/your-linkedin
- GitHub: https://github.com/your-github

---

# ⭐ If you found this project useful, don't forget to Star the repository!
