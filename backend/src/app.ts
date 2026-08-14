import express from 'express';
import cors from 'cors';
import { OrderRepository } from './repositories/OrderRepository';
import { ReturnRepository } from './repositories/ReturnRepository';
import { StockRepository } from './repositories/StockRepository';
import { OrderService } from './services/OrderService';
import { ReturnService } from './services/ReturnService';
import { StockService } from './services/StockService';
import { createChatRouter } from './routes/chat.routes';
import { createHealthRouter } from './routes/health.routes';
import adminRouter from './routes/admin.routes';
import { errorHandler } from './middleware/errorHandler';
import { logger } from './middleware/logger';

export function createApp(): express.Application {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(logger);

  // Initialize repositories with mock data
  const orderRepo = new OrderRepository();
  const returnRepo = new ReturnRepository();
  const stockRepo = new StockRepository();

  // Initialize services
  const orderService = new OrderService(orderRepo);
  const returnService = new ReturnService(returnRepo);
  const stockService = new StockService(stockRepo);

  // Routes
  app.use('/api', createChatRouter(orderService, returnService, stockService));
  app.use('/api/admin', adminRouter);
  app.use('/', createHealthRouter());

  // Error handling
  app.use(errorHandler);

  return app;
}
