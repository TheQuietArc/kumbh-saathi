const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, system } = req.body;
    const userMessage = messages[messages.length - 1].content;
    console.log('📨 Request received:', userMessage);

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: userMessage }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    });

    const data = await response.json();
    if (data.error) return res.status(400).json({ error: data.error });

    const replyText = data.choices?.[0]?.message?.content || '';
    console.log('✅ Reply sent');
    res.json({ content: [{ type: 'text', text: replyText }] });

  } catch (err) {
    console.error('Server error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/', (req, res) => res.send('KumbhSaathi API running ✅'));

app.listen(process.env.PORT || 3001, () => {
  console.log('🚀 Server running!');
});
