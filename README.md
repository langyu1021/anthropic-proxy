# Anthropic API Proxy on Railway

A pnpm monorepo containing an Express 5 API Server that acts as a reverse proxy for Anthropic's Claude API, with a status portal frontend.

## Project Structure

```
.
├── artifacts/
│   ├── api-server/          # Express 5 API Server with Anthropic proxy
│   │   ├── src/
│   │   │   ├── app.ts      # Express app setup
│   │   │   ├── index.ts    # Server entry point
│   │   │   └── routes/
│   │   │       └── proxy.ts # Anthropic proxy routes
│   │   └── package.json
│   └── api-portal/          # React status portal
│       ├── src/
│       │   ├── App.tsx      # Status page component
│       │   └── main.tsx     # React entry point
│       └── package.json
├── pnpm-workspace.yaml      # Monorepo configuration
└── package.json
```

## Features

- **Anthropic API Proxy**: Reverse proxy for Claude models with Bearer token authentication
- **Model Mapping**: Short name aliases (e.g., `claude-opus-4-7`) mapped to full model IDs
- **Streaming Support**: Full SSE streaming with keepalive heartbeats
- **Tool Use**: Complete support for Anthropic's tool calling API
- **50MB Body Limit**: Configured for large requests
- **Status Portal**: React frontend showing API health status

## Environment Variables

Required:
- `PROXY_API_KEY`: Bearer token for API authentication (set via Railway)
- `AI_INTEGRATIONS_ANTHROPIC_API_KEY`: Anthropic API key (auto-injected by Railway)
- `AI_INTEGRATIONS_ANTHROPIC_BASE_URL`: Anthropic API base URL (auto-injected by Railway)

Optional:
- `PORT`: Server port (default: 3000)

## API Endpoints

### GET /api/v1/models
List available Claude models.

```bash
curl -H "Authorization: Bearer YOUR_PROXY_API_KEY" \
  http://localhost:3000/api/v1/models
```

### POST /api/v1/messages
Send a message to Claude.

```bash
curl -X POST \
  -H "Authorization: Bearer YOUR_PROXY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-opus-4-7",
    "messages": [{"role": "user", "content": "Hello!"}],
    "max_tokens": 1024
  }' \
  http://localhost:3000/api/v1/messages
```

## Local Development

```bash
# Install dependencies
pnpm install

# Run both services in dev mode
pnpm dev

# Build all packages
pnpm build

# Start production servers
pnpm start
```

## Deployment on Railway

1. Connect this repository to Railway
2. Add Anthropic AI integration in Railway dashboard
3. Set `PROXY_API_KEY` environment variable
4. Deploy both api-server and api-portal artifacts

## Supported Models

- `claude-opus-4-7` / `claude-opus-4-7-20250219`
- `claude-opus-4-6` / `claude-opus-4-6-20250610`
- `claude-sonnet-4-6` / `claude-sonnet-4-6-20250514`
- `claude-haiku-4-5` / `claude-haiku-4-5-20251001`
