#!/usr/bin/env bash
# Start the server (npm run dev), then: bash test-api.sh | tee test-output.txt
B=${BASE_URL:-http://localhost:3000}; H='Content-Type: application/json'
run() { echo; echo "### $1"; shift; echo "\$ $*"; "$@"; echo; }
run "1. GET /health" curl -s $B/health
run "2. GET /menu" curl -s $B/menu
run "3. GET /menu/F101" curl -s $B/menu/F101
run "4. GET /menu?category=veg" curl -s "$B/menu?category=veg"
echo "### 5. POST /orders"; R=$(curl -s -w '\nHTTP %{http_code}' -X POST $B/orders -H "$H" -d '{"itemId":"F101","quantity":2}'); echo "$R"
ID=$(echo "$R" | sed -n 's/.*"orderId":"\([^"]*\)".*/\1/p' | head -1)
run "6. GET /orders" curl -s $B/orders
run "7. PUT /orders/:id (quantity 5 -> totalPrice 600)" curl -s -X PUT $B/orders/$ID -H "$H" -d '{"quantity":5}'
run "8. DELETE /orders/:id" curl -s -X DELETE $B/orders/$ID
run "Errors: unknown item (404)" curl -s -w '\nHTTP %{http_code}' -X POST $B/orders -H "$H" -d '{"itemId":"NOPE","quantity":1}'
run "Errors: bad quantity (400)" curl -s -w '\nHTTP %{http_code}' -X POST $B/orders -H "$H" -d '{"itemId":"F101","quantity":0}'
run "Errors: delete unknown (404)" curl -s -w '\nHTTP %{http_code}' -X DELETE $B/orders/unknown
