# ABC: Networks API

Простой REST API на Node.js + Express, запускаемый на двух портах (3001 и 3002) для демонстрации **round-robin балансировки нагрузки через Nginx**.

> Часть учебного проекта: *«Как работают сети и балансировщики»*

---

## 🚀 Функционал

- `GET /messages` — получить список сообщений  
- `POST /messages` — добавить новое сообщение (`{ "text": "..." }`)

Все данные хранятся в памяти (сбрасываются при перезапуске).

---

## 🛠 Установка

```bash
git clone https://github.com/trester2025-rgb/abc-networks-api.git
cd abc-networks-api
npm install
