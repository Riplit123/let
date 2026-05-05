const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// ====== Логирование ======
app.use((req, res, next) => {
  console.log(`[HTTP] ${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// ====== Статика ======
const PUBLIC_DIR = path.join(__dirname, 'public');
app.use(express.static(PUBLIC_DIR));

// ====== Маршруты ======
app.get('/', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));
app.get('/control', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'control.html')));
app.get('/display', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'display.html')));
app.get('/healthz', (req, res) => res.status(200).send('ok'));

// 404
app.use((req, res) => {
  console.warn(`[404] ${req.method} ${req.url}`);
  res.status(404).send(`Not Found: ${req.url}`);
});

// Ошибки
app.use((err, req, res, next) => {
  console.error('[EXPRESS ERROR]', err);
  res.status(500).send('Internal Server Error');
});

// ====== Состояние ======
// view: 'list' | 'video' | 'letter'
// readLetters: массив индексов уже прочитанных писем
let state = {
  view: 'list',
  selectedLetter: null,
  readLetters: []
};

// Всего писем
const TOTAL_LETTERS = 9;

// Таймер автосброса (чтобы не плодить дубликаты)
let resetTimer = null;

// ====== Хелпер: рассылка состояния всем ======
function broadcastState() {
  const broadcast = JSON.stringify({ type: 'state', state });
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      try { client.send(broadcast); } catch (e) {}
    }
  });
}

// ====== WebSocket ======
wss.on('connection', (ws, req) => {
  const ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.socket.remoteAddress;
  console.log(`[WS] Подключён: ${ip}. Всего: ${wss.clients.size}`);

  // Отправляем текущее состояние
  try {
    ws.send(JSON.stringify({ type: 'init', state }));
  } catch (e) {
    console.error('[WS] Ошибка init:', e.message);
  }

  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);

      if (data.type === 'select') {
        state.view = 'video';
        state.selectedLetter = data.index;
      } else if (data.type === 'videoEnded') {
        // Перешли к показу листа письма
        state.view = 'letter';
        if (!state.readLetters.includes(state.selectedLetter)) {
          state.readLetters.push(state.selectedLetter);
        }
      } else if (data.type === 'back') {
        state.view = 'list';
        state.selectedLetter = null;

        // === НОВОЕ: проверяем, все ли письма прочитаны ===
        if (state.readLetters.length >= TOTAL_LETTERS) {
          console.log('[STATE] Все письма прочитаны — автосброс через 2 секунды.');

          // Сначала рассылаем состояние "вернулись к списку, всё прочитано"
          broadcastState();

          // Через 2 секунды — сбрасываем (письма снова "оживают")
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            state.readLetters = [];
            state.view = 'list';
            state.selectedLetter = null;
            console.log('[STATE] Сброс выполнен — все письма снова доступны.');
            broadcastState();
            resetTimer = null;
          }, 2000);

          return; // важно — не дублируем broadcast ниже
        }

      } else if (data.type === 'reset') {
        state.view = 'list';
        state.selectedLetter = null;
        state.readLetters = [];
        if (resetTimer) {
          clearTimeout(resetTimer);
          resetTimer = null;
        }
      } else {
        return;
      }

      // Рассылаем всем (включая отправителя — для синхронизации)
      broadcastState();
    } catch (err) {
      console.error('[WS] Ошибка сообщения:', err.message);
    }
  });

  ws.on('close', () => {
    console.log(`[WS] Отключён. Осталось: ${wss.clients.size}`);
  });

  ws.on('error', (err) => {
    console.error('[WS] Ошибка соединения:', err.message);
  });
});

// Heartbeat
const heartbeat = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.isAlive === false) return ws.terminate();
    ws.isAlive = false;
    try { ws.ping(); } catch (e) {}
  });
}, 30000);

wss.on('close', () => clearInterval(heartbeat));

// Защита процесса
process.on('uncaughtException', (err) => console.error('[FATAL]', err));
process.on('unhandledRejection', (reason) => console.error('[FATAL]', reason));

// Старт
const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Сервер запущен на порту ${PORT}`);
  console.log(`   /         — главная`);
  console.log(`   /control  — планшет`);
  console.log(`   /display  — большой экран`);
});

process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});