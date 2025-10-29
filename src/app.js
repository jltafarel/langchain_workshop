import 'dotenv/config';
import express from 'express';
import http from 'http';

const app = express();
const port = 3000;

import router from './router.js';

app.use(express.json());
app.use(router);

const server = http.createServer(app);
server.timeout = 120000;

server.listen(port, async () => {
  try {
    console.log(`API is running on ${port}`);
  } catch (error) {
    console.error('Error starting server:', error.message);
  }
});
