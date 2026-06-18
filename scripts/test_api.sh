#!/bin/bash
# Basic Integration Test for TradeLens AI API

API_BASE="http://localhost:8080/api"

echo "Checking health..."
curl -s $API_BASE/health | grep "OK" || exit 1

echo "Fetching agents..."
AGENTS=$(curl -s $API_BASE/agents)
echo "Agents found: $(echo $AGENTS | jq '. | length')"

# Create a test agent
echo "Registering test agent..."
NEW_AGENT=$(curl -s -X POST $API_BASE/agents \
  -H "Content-Type: application/json" \
  -d '{"name": "Test-Bot", "strategy_type": "TEST_STRATEGY"}')
AGENT_ID=$(echo $NEW_AGENT | jq -r '.id')
echo "New Agent ID: $AGENT_ID"

# Log a trade
echo "Logging trade..."
curl -s -X POST $API_BASE/trades \
  -H "Content-Type: application/json" \
  -d '{
    "agent_id": "'$AGENT_ID'",
    "pair": "BTC/USDT",
    "side": "BUY",
    "price": 50000.0,
    "quantity": 0.1,
    "confidence": 0.9,
    "reason": "Test trade"
  }' | jq '.'

echo "Verifying performance..."
curl -s $API_BASE/agents/$AGENT_ID/performance | jq '.'

echo "Test Sequence Complete."
