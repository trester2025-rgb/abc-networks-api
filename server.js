const express = require('express');
const http = require('http');

const app = express();
app.use(express.json());

let messages = [{ id: 1, text: "Добро пожаловать в ABC: Networks API!" }];

app.get('/messages', (req, res) => {
  res.json(messages);
});

app.post('/messages', (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: "Поле 'text' обязательно и должно быть строкой" });
  }
  const newMessage = {
    id: messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1,
    text
  };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});

// Запуск двух серверов на портах 3001 и 3002
const createServer = (port) => {
  const server = http.createServer(app);
  server.listen(port, () => {
    console.log(`✅ ABC: Networks API запущен на порту ${port}`);
  });
};

createServer(3001);
createServer(3002);
