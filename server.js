const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let messages = [];

app.post('/sms-webhook', (req, res) => {
  // Handle case where payload arrives as a stringified JSON key
  let payload = req.body;
  if (typeof payload === 'object' && Object.keys(payload).length === 1 && Object.values(payload)[0] === '') {
    try {
      payload = JSON.parse(Object.keys(payload)[0]);
    } catch (e) {}
  }

  // Extract only the SMS content and sender number
  const sender = payload.number || payload.from || payload.sender || 'SMS';
  const text = payload.content || payload.message || payload.text || payload.body || 'Empty message';

  messages.unshift({
    id: Date.now(),
    sender,
    text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });

  if (messages.length > 20) messages.pop();

  res.status(200).send('OK');
});

app.get('/messages', (req, res) => {
  res.json(messages);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
