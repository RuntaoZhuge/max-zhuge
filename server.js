/**
 * Simple Express proxy server for DeepSeek API
 * Bypasses CORS restrictions by making server-side requests
 */

import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'DeepSeek proxy server running' });
});

// Proxy endpoint for DeepSeek API
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, max_tokens = 300, temperature = 0.7 } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array required' });
    }

    const apiKey = process.env.VITE_DEEPSEEK_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'DeepSeek API key not configured' });
    }

    console.log('📤 Proxying request to DeepSeek API...');

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages,
        max_tokens,
        temperature
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ DeepSeek API error:', response.status, errorData);
      return res.status(response.status).json({
        error: 'DeepSeek API error',
        status: response.status,
        details: errorData
      });
    }

    const data = await response.json();
    console.log('✅ DeepSeek API success');

    res.json(data);
  } catch (error) {
    console.error('❌ Proxy error:', error);
    res.status(500).json({
      error: 'Proxy server error',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 DeepSeek Proxy Server running on http://localhost:${PORT}`);
  console.log(`📡 Proxy endpoint: http://localhost:${PORT}/api/chat`);
  console.log(`💚 Health check: http://localhost:${PORT}/health\n`);
});
