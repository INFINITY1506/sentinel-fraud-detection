# Sentinel - Enterprise Fraud Detection System

Sentinel is a real-time fraud detection dashboard designed for enterprise security operations. It leverages machine learning (XGBoost) to analyze transaction patterns and identify high-risk activity instantly.

![Sentinel Dashboard](https://via.placeholder.com/800x400?text=Sentinel+Dashboard+Preview)

## 🏗 Architecture

The system is built using a modern MLOps stack:

- **Frontend:** React + Vite + Tailwind CSS (Sci-Fi Security Console Theme)
- **Backend:** FastAPI (Python)
- **ML Engine:** XGBoost Classifier (Trained on synthetic transaction data)
- **Infrastructure:** Docker & Docker Compose
- **Database:** Redis (for caching/session storage - *optional/extensible*)

## 🚀 Quick Start

You can spin up the entire stack locally using Docker.

### Prerequisites
- Docker & Docker Compose installed

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/sentinel-fraud-detection.git
   cd sentinel-fraud-detection
   ```

2. **Start the application:**
   ```bash
   docker compose up -d --build
   ```

3. **Access the Dashboard:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

   - **Safe Transaction Test:** Enter Amount < $9000
   - **Fraud Alert Test:** Enter Amount > $9000

## 🛠 Tech Stack Details

| Component | Technology | Description |
|-----------|------------|-------------|
| **UI/UX** | React, Lucide | Glassmorphic "Command Center" interface |
| **Styling** | Tailwind CSS | Deep Slate dark mode with neon accents |
| **API** | FastAPI | High-performance async Python backend |
| **Model** | XGBoost | binary classification model for fraud scoring |

## 🛡 License

This project is licensed under the MIT License - see the LICENSE file for details.
