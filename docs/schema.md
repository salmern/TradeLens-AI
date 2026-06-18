# Database Schema Design - TradeLens AI

This document outlines the relational database schema for TradeLens AI.

## Entity Relationship Diagram (Conceptual)

```mermaid
erDiagram
    AGENTS ||--o{ TRADES : executes
    AGENTS ||--o{ EVALUATIONS : has
    AGENTS ||--o{ RISK_ALERTS : triggers
    
    AGENTS {
        uuid id PK
        string name
        string strategy_type
        timestamp created_at
    }
    
    TRADES {
        uuid id PK
        uuid agent_id FK
        string pair
        string side
        decimal price
        decimal quantity
        decimal confidence
        text reason
        timestamp timestamp
    }
    
    MARKET_SNAPSHOTS {
        uuid id PK
        string pair
        decimal price
        decimal volatility
        timestamp timestamp
    }
    
    EVALUATIONS {
        uuid id PK
        uuid agent_id FK
        decimal win_rate
        decimal profit_factor
        decimal max_drawdown
        decimal sharpe_ratio
        timestamp created_at
    }
    
    RISK_ALERTS {
        uuid id PK
        uuid agent_id FK
        string risk_level
        text message
        timestamp created_at
    }
```

## Tables Detail

### agents
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique identifier for the agent |
| name | VARCHAR(255) | NOT NULL | Human-readable name |
| strategy_type | VARCHAR(100) | NOT NULL | Type of strategy (e.g., TREND_FOLLOWING) |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Creation timestamp |

### trades
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique identifier for the trade |
| agent_id | UUID | NOT NULL, REFERENCES agents(id) | Executing agent |
| pair | VARCHAR(20) | NOT NULL | Trading pair (e.g., BTC/USDT) |
| side | VARCHAR(10) | NOT NULL | BUY or SELL |
| price | NUMERIC(20, 8) | NOT NULL | Execution price |
| quantity | NUMERIC(20, 8) | NOT NULL | Amount traded |
| confidence | NUMERIC(5, 4) | NOT NULL | AI confidence score (0-1) |
| reason | TEXT | | Qualitative reasoning |
| timestamp | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Execution time |

### market_snapshots
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique identifier |
| pair | VARCHAR(20) | NOT NULL | Trading pair |
| price | NUMERIC(20, 8) | NOT NULL | Market price at snapshot |
| volatility | NUMERIC(10, 8) | | Computed volatility |
| timestamp | TIMESTAMPTZ | NOT NULL | Snapshot time |

### evaluations
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique identifier |
| agent_id | UUID | NOT NULL, REFERENCES agents(id) | Target agent |
| win_rate | NUMERIC(5, 4) | | Percentage of winning trades |
| profit_factor | NUMERIC(10, 4) | | Gross Profit / Gross Loss |
| max_drawdown | NUMERIC(10, 4) | | Maximum peak-to-trough decline |
| sharpe_ratio | NUMERIC(10, 4) | | Risk-adjusted return |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Computation time |

### risk_alerts
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Unique identifier |
| agent_id | UUID | NOT NULL, REFERENCES agents(id) | Affected agent |
| risk_level | VARCHAR(20) | NOT NULL | LOW, MEDIUM, HIGH, CRITICAL |
| message | TEXT | NOT NULL | Alert detail |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | Detection time |

## Indexes
- `trades(agent_id, timestamp)`: Optimized for fetching an agent's trade history.
- `market_snapshots(pair, timestamp)`: Optimized for time-series market data retrieval.
- `evaluations(agent_id, created_at)`: Optimized for tracking performance trends.
- `risk_alerts(agent_id, created_at)`: Optimized for monitoring recent risks.
