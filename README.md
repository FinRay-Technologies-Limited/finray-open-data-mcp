# Finray open data MCP server

A remote, read-only MCP server for European firm register entries and ISO 20022 reason codes, published by [Finray](https://finray.tech/).

- Endpoint: `https://finray.tech/mcp` (Streamable HTTP, no API key)
- Registry name: `tech.finray/open-data` in the [official MCP registry](https://registry.modelcontextprotocol.io/)
- Documentation: https://finray.tech/developers/open-data/
- Can move money: **no**. The server returns public data only. It cannot move money, hold funds or change anything.

## What it serves

- 2'112 firm entries from the EBA, ESMA and FINMA registers: e-money institutions, payment institutions, MiCA crypto-asset service providers and Swiss FinTech licence holders
- Licence changes found between weekly register snapshots
- 50 ISO 20022 reject, return and recall reason codes

Every answer carries its source register, the snapshot date and a `cite_as` line.

## Tools

| Tool | What it does |
|---|---|
| `search_licensed_firms` | Search firm register entries by name or identifier, home country and kind (`emi`, `pi`, `casp`, `fintech_licence`) |
| `get_licensed_firm` | Get one register entry by its slug |
| `list_licence_changes` | List changes between weekly register snapshots, newest first |
| `lookup_iso20022_reason_code` | Look up one ISO 20022 reason code, such as AC04 |
| `search_iso20022_reason_codes` | Search reason codes by words, such as closed account |

All tools are annotated read-only, idempotent and non-destructive.

## Connect

Claude Code:

```sh
claude mcp add --transport http finray-open-data https://finray.tech/mcp
```

Any client that reads an `mcp.json`:

```json
{
  "mcpServers": {
    "finray-open-data": { "type": "http", "url": "https://finray.tech/mcp" }
  }
}
```

The same data is available as plain JSON files under `https://finray.tech/api/open/v1/`.

## Licence and citing

The terms of each source apply, and each response lists them in its `licence` field. ESMA and the EBA authorise reproduction of their material with the source acknowledged. FINMA's terms give no reuse permission, so its list appears as public licence facts with FINMA's link and date.

When you quote a record, use its `cite_as` line and also name the authority that publishes the register. A firm record is a register entry, not a confirmation of a current licence: its `status_note` can record a revocation, liquidation or an ended authorisation.

## Files

- `server.json`: the entry published to the official MCP registry.

Questions and corrections: https://finray.tech/method/
