-- Add migration script here

-- UP
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Agents table
CREATE TABLE IF NOT EXISTS agents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    strategy_type VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create Trades table
CREATE TABLE IF NOT EXISTS trades (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
    pair VARCHAR(20) NOT NULL,
    side VARCHAR(10) NOT NULL,
    price NUMERIC(20, 8) NOT NULL,
    quantity NUMERIC(20, 8) NOT NULL,
    confidence NUMERIC(5, 4) NOT NULL,
    reason TEXT,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create Market Snapshots table
CREATE TABLE IF NOT EXISTS market_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pair VARCHAR(20) NOT NULL,
    price NUMERIC(20, 8) NOT NULL,
    volatility NUMERIC(10, 8),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create Evaluations table
CREATE TABLE IF NOT EXISTS evaluations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
    win_rate NUMERIC(5, 4),
    profit_factor NUMERIC(10, 4),
    max_drawdown NUMERIC(10, 4),
    sharpe_ratio NUMERIC(10, 4),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create Risk Alerts table
CREATE TABLE IF NOT EXISTS risk_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
    risk_level VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_trades_agent_timestamp ON trades(agent_id, timestamp);
CREATE INDEX idx_market_snapshots_pair_timestamp ON market_snapshots(pair, timestamp);
CREATE INDEX idx_evaluations_agent_created ON evaluations(agent_id, created_at);
CREATE INDEX idx_risk_alerts_agent_created ON risk_alerts(agent_id, created_at);

-- DOWN
-- DROP INDEX IF EXISTS idx_risk_alerts_agent_created;
-- DROP INDEX IF EXISTS idx_evaluations_agent_created;
-- DROP INDEX IF EXISTS idx_market_snapshots_pair_timestamp;
-- DROP INDEX IF EXISTS idx_trades_agent_timestamp;

-- DROP TABLE IF EXISTS risk_alerts;
-- DROP TABLE IF EXISTS evaluations;
-- DROP TABLE IF EXISTS market_snapshots;
-- DROP TABLE IF EXISTS trades;
-- DROP TABLE IF EXISTS agents;
