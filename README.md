# Finray open data MCP

Read-only public firm register entries from the EBA, ESMA and FINMA registers, licence changes, and ISO 20022 reason codes. The remote server runs at https://finray.tech/mcp over Streamable HTTP. It needs no key, account or sign-up.

**Can move money: no**

This server cannot read customer bank accounts, submit payments, hold funds or change records. For account and payment access through a core banking system, see [how to connect a payment MCP server](https://finray.tech/mcp-servers/how-to-connect/) and the [open data documentation](https://finray.tech/developers/open-data/).

## Tools

- `search_licensed_firms`: Search e-money institutions, payment institutions, MiCA crypto-asset service providers and Swiss FinTech licence holders from the EBA, ESMA and FINMA registers. Public data only. Returns the finray.tech page, the source register, the snapshot date and a cite_as line. A result is a register entry, not a confirmation of a current licence: status_note can record a revocation, liquidation or an ended authorisation, so read it before you describe a firm.
- `get_licensed_firm`: Get one register entry by the slug that search_licensed_firms returns. status_note can record a revocation, liquidation or an ended authorisation, so read it before you describe the firm. Public data only.
- `list_licence_changes`: List changes found between weekly register snapshots (firm added or removed, status, host countries, name), newest first. A removal means absence from a snapshot, not a licence decision. Public data only.
- `lookup_iso20022_reason_code`: Look up one ISO 20022 reject, return or recall reason code, such as AC04: its name, the meaning in Finray's words, the messages that carry it and the networks that list it. Public data only.
- `search_iso20022_reason_codes`: Search ISO 20022 reason codes by words, for example closed account or timeout. Public data only.

The full tool schemas and annotations are in [tools-list.json](examples/tools-list.json). It matches the live tools/list response of https://finray.tech/mcp as of 12 December 2026. Each tool is read-only, non-destructive, idempotent and closed-world according to its annotations.

## Connect

Client configuration examples are templates for clients that support remote Streamable HTTP. Client version, workspace policy and plan may affect connector availability. No proxy package or API key is needed by this server.

### Claude Desktop

In a version of Claude Desktop that offers a remote custom connector, add a connector using these fields. Use the connector form rather than putting a remote URL in a stdio command configuration.

```json
{
  "name": "Finray open data",
  "url": "https://finray.tech/mcp",
  "authentication": "none"
}
```

This is a form field reference, not a claude_desktop_config.json schema.

### Claude Code

```sh
claude mcp add --transport http finray-open-data https://finray.tech/mcp
```


### Cursor

Merge this entry into .cursor/mcp.json for a client supporting remote HTTP servers:

```json
{
  "mcpServers": {
    "finray-open-data": {
      "url": "https://finray.tech/mcp"
    }
  }
}
```


### VS Code

Merge into .vscode/mcp.json:

```json
{
  "servers": {
    "finray-open-data": {
      "type": "http",
      "url": "https://finray.tech/mcp"
    }
  }
}
```


### ChatGPT connectors

In a workspace that permits custom remote MCP connectors/apps, use the connector form:

```json
{
  "name": "Finray open data",
  "server_url": "https://finray.tech/mcp",
  "authentication": "none"
}
```

This is a form field reference, not an importable ChatGPT config file. The server exposes tools only; it does not expose an MCP Apps UI or payment approval interface.

## curl

The stateless server accepts individual JSON-RPC requests. A GET returns a description with HTTP 405; use POST for a tool request.

```sh
curl --fail-with-body -sS https://finray.tech/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
printf '\n'
curl --fail-with-body -sS https://finray.tech/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"lookup_iso20022_reason_code","arguments":{"code":"AC04"}}}'
printf '\n'

```

Run the complete example with sh examples/curl.sh.

## TypeScript client

[examples/client.ts](examples/client.ts) is a 30-line client using @modelcontextprotocol/sdk (tested with version 1.32.2). In an ES module project ("type": "module") with that SDK and Node TypeScript stripping support, run:

```sh
node --experimental-strip-types examples/client.ts
```

MCP_URL may point to a local test server.

## Sources, dates and licences

- Firm entries: EBA register of payment and electronic money institutions, ESMA interim MiCA register, FINMA FinTech licence holders. EBA and ESMA authorise reproduction with source acknowledgement. FINMA terms give no reuse permission; its entries appear as public licence facts with the authority link and date.
- Licence changes: differences between weekly register snapshots. A removal means absence from a snapshot, not a licence decision. Any source-specific terms in the response apply, including those on historical OCC rows.
- ISO 20022 reason codes: names from public EPC and SIX guides; network references also include FedNow operating procedures where listed. Meanings and next steps are Finray’s own words. Each source document governs its own text; this repository grants no blanket data licence.
- Every dataset response includes source, snapshot_date, licence and cite_as. Read those fields, name the authority, give the snapshot date and cite finray.tech when quoting a result. A firm entry does not confirm a current licence; read status_note.
- Register snapshots are refreshed weekly; JSON assets are rebuilt with each site release. Cache normal reads. The service may slow or block traffic that strains it.

Source details and terms: [open data](https://finray.tech/developers/open-data/#licence), [registers](https://finray.tech/registers/), [reason codes](https://finray.tech/tools/iso-20022-reason-codes/). The source snapshot is informational and no authority endorses the data.

## Repository scope

This repository documents the hosted remote server at https://finray.tech/mcp and provides client examples. The server itself runs on finray.tech; this repository does not contain a standalone server implementation. server.json is the MCP registry entry, version 1.0.1.
