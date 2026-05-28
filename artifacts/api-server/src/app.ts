import express from 'express';
import proxyRouter from './routes/proxy.js';

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Health check
app.get('/api/healthz', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Anthropic proxy routes
app.use('/api/v1', proxyRouter);

export default app;
