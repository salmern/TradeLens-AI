-- Seed data for TradeLens AI

-- 1. Insert Agents
INSERT INTO
    agents (id, name, strategy_type)
VALUES (
        'f0a1b2c3-d4e5-4f6a-b7c8-d9e0f1a2b3c4',
        'Alpha-Centauri',
        'TREND_FOLLOWING'
    ),
    (
        'a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6',
        'Deep-Liquidity',
        'MEAN_REVERSION'
    ),
    (
        'c2d3e4f5-a6b7-c8d9-e0f1-a2b3c4d5e6f7',
        'Neural-Scout',
        'SCALPING'
    );

-- 2. Insert Trades for Alpha-Centauri
INSERT INTO
    trades (
        agent_id,
        pair,
        side,
        price,
        quantity,
        confidence,
        reason
    )
VALUES (
        'f0a1b2c3-d4e5-4f6a-b7c8-d9e0f1a2b3c4',
        'BTC/USDT',
        'BUY',
        65000.00,
        0.5,
        0.85,
        'Golden cross detected on 4h timeframe'
    ),
    (
        'f0a1b2c3-d4e5-4f6a-b7c8-d9e0f1a2b3c4',
        'ETH/USDT',
        'SELL',
        3500.00,
        2.0,
        0.92,
        'Resistance breach at $3600'
    ),
    (
        'f0a1b2c3-d4e5-4f6a-b7c8-d9e0f1a2b3c4',
        'BTC/USDT',
        'BUY',
        64500.00,
        1.2,
        0.78,
        'Support bounce confirmed'
    );

-- 3. Insert Trades for Deep-Liquidity
INSERT INTO
    trades (
        agent_id,
        pair,
        side,
        price,
        quantity,
        confidence,
        reason
    )
VALUES (
        'a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6',
        'SOL/USDT',
        'BUY',
        145.00,
        50.0,
        0.65,
        'Oversold RSI on 15m'
    ),
    (
        'a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6',
        'SOL/USDT',
        'SELL',
        150.00,
        50.0,
        0.70,
        'Target take-profit reached'
    );

-- 4. Insert Risk Alerts
INSERT INTO
    risk_alerts (
        agent_id,
        alert_type,
        description
    )
VALUES (
        'f0a1b2c3-d4e5-4f6a-b7c8-d9e0f1a2b3c4',
        'High Exposure',
        'Agent total exposure exceeds 10.0 units in a single pair.'
    ),
    (
        'c2d3e4f5-a6b7-c8d9-e0f1-a2b3c4d5e6f7',
        'Low Confidence Anomaly',
        'Trade executed with confidence 0.15 (threshold 0.2).'
    );

-- 5. Insert Evaluations
INSERT INTO evaluation_reports (agent_id, total_trades, success_rate, summary, optimization_tips) VALUES
('f0a1b2c3-d4e5-4f6a-b7c8-d9e0f1a2b3c4', 3, 66.6, 'Agent exhibits strong momentum bias with high confidence entries.', ARRAY['Tighten stop-loss on ETH pairs', 'Increase frequency on BTC volatility peaks']);