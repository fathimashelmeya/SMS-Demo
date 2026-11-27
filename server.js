const express = require('express');
const app = express();

// Middleware to parse incoming JSON and form data from the SMS app
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); // Serves your index.html

// Temporary storage in memory (resets if server restarts)
let messages = [];

// 1. Webhook endpoint: Paste THIS URL into your SMS Forwarder app
app.post('/sms-webhook', (req, res) => {
  console.log('Incoming SMS payload:', req.body); // Check your server logs to see exact field names!

  // Different SMS forwarder apps use different field names (text, message, body, msg, etc.)
  const sender = req.body.from || req.body.sender || req.body.number || 'Unknown';
  const text = req.body.message || req.body.text || req.body.body || req.body.msg || JSON.stringify(req.body);

  messages.unshift({
    sender,
    text,
    time: new Date().toLocaleTimeString()
  });

  // Keep only the latest 20 messages
  if (messages.length > 20) messages.pop();

  res.status(200).send('OK');
});

// 2. Endpoint for your HTML page to fetch messages
app.get('/messages', (req, res) => {
  res.json(messages);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
