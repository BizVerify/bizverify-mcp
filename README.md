# BizVerify MCP Server

> KYB for AI agents — verify and search business entities across US state and international company registries, straight from any MCP client.

[![Glama score](https://glama.ai/mcp/servers/BizVerify/bizverify-mcp/badges/score.svg)](https://glama.ai/mcp/servers/BizVerify/bizverify-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

[BizVerify](https://bizverify.co/) checks a company’s registered name in a jurisdiction you choose. Status, standing and other fields vary by [registry](https://bizverify.co/verify/). A missing value means the record did not establish that fact. Repeat checks may return a stored result.

The canonical BizVerify MCP server is **hosted** as a Streamable HTTP endpoint:

```
https://api.bizverify.co/mcp
```

For clients that require a local process, this repository includes a **stdio bridge** and a Dockerfile.

## Try a free request

Connect your client using the [MCP setup guide](https://docs.bizverify.co/mcp/setup/) and ask:

> Use only `list_jurisdictions` and `get_config`. Which active jurisdictions support deep checks, and how many credits would one quick check use? Do not run a verification.

Compare the answer with the [coverage list](https://bizverify.co/verify/). Both tools work without a key. When you run a verification, review the returned name before relying on a status. If you receive a job ID, poll with `check_job_status` instead of starting another verification.

## Tools

| Tool | Auth | What it does |
|------|------|--------------|
| `get_config` | – | Supported jurisdictions, credit pricing, packages, features |
| `list_jurisdictions` | – | All jurisdictions with capabilities and active status |
| `verify_business` | ✅ | Check registration and available status fields. Deep checks can include addresses, officers and other registry details. |
| `search_entities` | ✅ | Find companies by name. Each jurisdiction costs 2 credits. Omitting the jurisdiction searches every active jurisdiction. |
| `check_job_status` | ✅ | Poll an async verification job (free) |
| `get_entity` | ✅ | Retrieve cached entity data by ID (free) |
| `get_entity_history` | ✅ | Review verification snapshots for an entity (5 credits per successful call, including repeats). |
| `get_account` | ✅ | Account details and credit balance |

Tools marked ✅ require an API key (or OAuth token). `get_config` and `list_jurisdictions` are free and unauthenticated.

The server lists `purchase_credits` only when checkout is enabled. Check your client’s live tool list for availability.

## Quick start

### Option A — Hosted endpoint (recommended)

For remote MCP clients, add `https://api.bizverify.co/mcp` as a Streamable HTTP server. Try a free request first. For protected tools, sign in with OAuth when prompted or configure the `X-API-Key` header in your client’s secret settings.

For stdio-only clients, bridge the hosted endpoint with [`mcp-remote`](https://www.npmjs.com/package/mcp-remote):

```json
{
  "mcpServers": {
    "bizverify": {
      "command": "npx",
      "args": [
        "-y", "mcp-remote", "https://api.bizverify.co/mcp",
        "--header", "X-API-Key:${BIZVERIFY_API_KEY}"
      ],
      "env": { "BIZVERIFY_API_KEY": "your-api-key" }
    }
  }
}
```

### Option B — This bridge (from source)

```bash
git clone https://github.com/BizVerify/bizverify-mcp.git
cd bizverify-mcp
npm install
npm run build
```

Then register it with your client (Claude Desktop, Cursor, etc.):

```json
{
  "mcpServers": {
    "bizverify": {
      "command": "node",
      "args": ["/absolute/path/to/bizverify-mcp/dist/index.js"],
      "env": { "BIZVERIFY_API_KEY": "your-api-key" }
    }
  }
}
```

### Option C — Docker

```bash
docker build -t bizverify-mcp .
docker run -i --rm -e BIZVERIFY_API_KEY bizverify-mcp
```

```json
{
  "mcpServers": {
    "bizverify": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "BIZVERIFY_API_KEY", "bizverify-mcp"],
      "env": { "BIZVERIFY_API_KEY": "your-api-key" }
    }
  }
}
```

## Configuration

| Env var | Required | Default | Description |
|---------|----------|---------|-------------|
| `BIZVERIFY_API_KEY` | For authenticated tools | – | Your BizVerify API key, sent as `X-API-Key`. `get_config` and `list_jurisdictions` work without it. |
| `BIZVERIFY_MCP_URL` | No | `https://api.bizverify.co/mcp` | Override the upstream MCP endpoint. |

## Getting an API key

New accounts start with **50 free credits**. Read the [terms](https://bizverify.co/terms/) before requesting access. Set `accept_terms` to true only if you agree.

```bash
# 1. Request an access code (sent by email)
curl -X POST https://api.bizverify.co/v1/auth/request-access \
  -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com","accept_terms":true}'

# 2. Exchange the 6-digit code for an API key
curl -X POST https://api.bizverify.co/v1/auth/verify-access \
  -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com","code":"123456","label":"mcp"}'
```

See the [setup guide](https://bizverify.co/mcp/) and [docs](https://docs.bizverify.co) for full details.

## Development

```bash
npm install
npm run build        # compile to dist/
npm run typecheck    # type-check only
npm start            # run the stdio bridge

# Refresh the offline tool snapshot from the live endpoint
node scripts/gen-snapshot.mjs
```

The bundled `src/tools-snapshot.ts` is used **only** as an offline fallback for `tools/list` (e.g. during a sandboxed container check). Live requests use the hosted server.

## Links

- 🌐 Website: https://bizverify.co
- 🔌 MCP setup guide: https://bizverify.co/mcp/
- 📚 Docs: https://docs.bizverify.co
- 🧩 Glama connector: https://glama.ai/mcp/connectors/co.bizverify/mcp

## License

[MIT](./LICENSE) © BizVerify
