import dotenv from 'dotenv';
dotenv.config();

import { createApp } from './app';
import { dbPool } from './config/database';

const PORT = process.env.PORT || 3000;

const app = createApp(dbPool);

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    dbPool.end(() => {
      console.log('Database pool closed');
      process.exit(0);
    });
  });
});
