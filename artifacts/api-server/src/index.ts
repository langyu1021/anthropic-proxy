import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/healthz`);
  console.log(`Models endpoint: http://localhost:${PORT}/api/v1/models`);
});
