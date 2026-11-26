const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

let messages = [];

app.post("/receive-sms", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const sms = {
    message: message,
    receivedAt: new Date().toLocaleString(),
  };

  messages.unshift(sms);

  res.json({ success: true, sms });
});

app.get("/messages", (req, res) => {
  res.json(messages);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
