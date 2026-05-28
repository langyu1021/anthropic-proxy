import { Router, Request, Response } from 'express';
import Anthropic from '@anthropic-ai/sdk';

const router = Router();

// Model mapping: short name -> full ID
const MODEL_MAP: Record<string, string> = {
  'claude-opus-4-7': 'claude-opus-4-7-20250219',
  'claude-opus-4-7-20250219': 'claude-opus-4-7-20250219',
  'claude-opus-4-6': 'claude-opus-4-6-20250610',
  'claude-opus-4-6-20250610': 'claude-opus-4-6-20250610',
  'claude-sonnet-4-6': 'claude-sonnet-4-6-20250514',
  'claude-sonnet-4-6-20250514': 'claude-sonnet-4-6-20250514',
  'claude-haiku-4-5': 'claude-haiku-4-5-20251001',
  'claude-haiku-4-5-20251001': 'claude-haiku-4-5-20251001',
};

const SUPPORTED_MODELS = [
  {
    id: 'claude-opus-4-7-20250219',
    object: 'model',
    created: 1739635200,
    owned_by: 'anthropic',
    aliases: ['claude-opus-4-7'],
  },
  {
    id: 'claude-opus-4-6-20250610',
    object: 'model',
    created: 1718390400,
    owned_by: 'anthropic',
    aliases: ['claude-opus-4-6'],
  },
  {
    id: 'claude-sonnet-4-6-20250514',
    object: 'model',
    created: 1715644800,
    owned_by: 'anthropic',
    aliases: ['claude-sonnet-4-6'],
  },
  {
    id: 'claude-haiku-4-5-20251001',
    object: 'model',
    created: 1727740800,
    owned_by: 'anthropic',
    aliases: ['claude-haiku-4-5'],
  },
];

// Verify Bearer Token middleware
const verifyToken = (req: Request, res: Response, next: Function) => {
  const authHeader = req.headers.authorization;
  const expectedToken = process.env.PROXY_API_KEY;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header' });
  }

  const token = authHeader.slice(7);
  if (token !== expectedToken) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  next();
};

// GET /api/v1/models - List available models
router.get('/models', verifyToken, (req: Request, res: Response) => {
  res.json({
    object: 'list',
    data: SUPPORTED_MODELS,
  });
});

// POST /api/v1/messages - Anthropic Messages API proxy
router.post('/messages', verifyToken, async (req: Request, res: Response) => {
  try {
    const {
      model,
      system,
      messages,
      tools,
      tool_choice,
      max_tokens,
      stream = false,
      ...otherParams
    } = req.body;

    // Validate model
    if (!model || typeof model !== 'string') {
      return res.status(400).json({ error: 'model field is required' });
    }

    const fullModelId = MODEL_MAP[model];
    if (!fullModelId) {
      return res.status(400).json({
        error: `Unsupported model: ${model}. Supported models: ${Object.keys(MODEL_MAP).join(', ')}`,
      });
    }

    // Initialize Anthropic client
    const client = new Anthropic({
      apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY,
      baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL,
    });

    // Build request payload
    const requestPayload: any = {
      model: fullModelId,
      messages,
      ...otherParams,
    };

    if (system) requestPayload.system = system;
    if (tools) requestPayload.tools = tools;
    if (tool_choice) requestPayload.tool_choice = tool_choice;
    if (max_tokens) requestPayload.max_tokens = max_tokens;

    // Handle streaming
    if (stream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const messageStream = await client.messages.stream(requestPayload);

      let keepaliveInterval: NodeJS.Timeout | null = null;

      try {
        // Start keepalive heartbeat
        keepaliveInterval = setInterval(() => {
          res.write(': keepalive\n\n');
        }, 5000);

        // Forward all events
        for await (const event of messageStream) {
          res.write(`data: ${JSON.stringify(event)}\n\n`);
        }
      } finally {
        if (keepaliveInterval) clearInterval(keepaliveInterval);
        res.end();
      }

      req.on('close', () => {
        if (keepaliveInterval) clearInterval(keepaliveInterval);
      });
    } else {
      // Non-streaming: buffer complete response
      const messageStream = await client.messages.stream(requestPayload);
      const finalMessage = await messageStream.finalMessage();
      res.json(finalMessage);
    }
  } catch (error: any) {
    console.error('Proxy error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
    });
  }
});

export default router;
