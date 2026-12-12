#!/bin/sh
set -eu
# Override only when running against a local test server.
MCP_URL="${MCP_URL:-https://finray.tech/mcp}"
curl --fail-with-body -sS "$MCP_URL" \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
printf '\n'
curl --fail-with-body -sS "$MCP_URL" \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"lookup_iso20022_reason_code","arguments":{"code":"AC04"}}}'
printf '\n'
