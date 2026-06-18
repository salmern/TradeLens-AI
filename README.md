# TradeLens AI: Autonomous Trading Observability Platform

TradeLens AI is a production-grade observability and evaluation infrastructure for autonomous trading agents. Built with Rust (Actix Web, SQLx) and React, it provides real-time monitoring, risk auditing, and strategy evaluation for AI-driven trading systems.

## 🚀 Key Features

- **Real-time Ingestion**: High-throughput trade event logging with structured metadata.
- **Risk Engine**: Automated anomaly detection (high exposure, low confidence, etc.).
- **Evaluation Engine**: Post-trade qualitative analysis and strategy optimization tips.
- **Metrics Dashboard**: Premium glassmorphism UI with real-time charting (Recharts).
- **Replay Engine**: Filtered historical data playback for strategy testing.
- **Export Center**: Multi-format (CSV/JSON) data extraction for offline research.

## 🛠 Tech Stack

- **Backend**: Rust (Actix Web), PostgreSQL (SQLx), Token/Validator logic.
- **Frontend**: React (Vite), Tailwind CSS, Lucide Icons, Recharts.
- **Infrastructure**: Docker & Docker Compose (Multi-stage builds).

## 📦 Quick Start

### 1. Prerequisites
- Docker & Docker Compose
- Rust (optional for local builds)
- Node.js (optional for local frontend)

### 2. Launch with Docker
```bash
docker-compose up --build
```
Access the Dashboard at `http://localhost:3000`.

### 3. Local Development
**Backend**:
```bash
cd backend
cargo run
```
**Frontend**:
```bash
cd frontend
npm install
npm run dev
```

## 📊 API Reference

- `GET /api/agents`: List all nodes.
- `POST /api/trades`: Ingest a new trade event.
- `GET /api/agents/{id}/performance`: Get efficiency metrics.
- `GET /api/agents/{id}/alerts`: View security anomalies.
- `POST /api/agents/{id}/evaluate`: Trigger qualitative audit.
- `POST /api/agents/{id}/replay`: Replay historical data.

## 🛡 Security & Design
- **Type Safety**: Strong types for all currency and quantity calculations (BigDecimal).
- **Glassmorphism UI**: High-end aesthetic using Vanilla CSS + Tailwind.
- **Auditing**: Continuous risk monitoring integrated into the ingestion pipeline.

---
Built with 🦀 by Antigravity (Advanced Agentic Coding Team).
