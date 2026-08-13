import { Router, Request, Response } from 'express';
import { OrderService } from '../services/OrderService';
import { ReturnService } from '../services/ReturnService';
import { StockService } from '../services/StockService';
import { IntentClassifier } from '../intents/IntentClassifier';
import { validateRequest } from '../middleware/validation';

export function createChatRouter(
  orderService: OrderService,
  returnService: ReturnService,
  stockService: StockService
): Router {
  const router = Router();
  const classifier = new IntentClassifier();

  router.post('/chat', validateRequest('message'), async (req: Request, res: Response) => {
    try {
      const { message, customerId } = req.body;

      const intent = classifier.classify({ message, customerId });

      let response: any;
      switch (intent.type) {
        case 'order_status':
          if (intent.extractedData.orderNumber) {
            response = await orderService.getOrderStatus(intent.extractedData.orderNumber);
          } else {
             response = {
                handled: false,
                message: 'To track an existing order, please provide your order number (e.g., 123456). If you want to place a new order, please type "how to place an order".'
             };
          }
          break;
        case 'return_question':
          if (intent.extractedData.returnNumber) {
            response = await returnService.getReturnStatus(intent.extractedData.returnNumber);
          } else {
             response = {
                handled: false,
                message: 'To check a return status, please provide your return number (e.g., RET-001). If you want to initiate a new return, please visit our Returns Portal at returns.northstar.com.'
             };
          }
          break;
        case 'stock_check':
          if (intent.extractedData.productId && intent.extractedData.size) {
            response = await stockService.checkAvailability(
              intent.extractedData.productId,
              intent.extractedData.size
            );
          } else {
             response = {
                handled: false,
                message: 'Please provide both the product ID (e.g., PROD-100) and the size (e.g., S, M, L).'
             };
          }
          break;
        case 'how_to_order':
          response = {
            handled: true,
            message: 'You can place a new order or book a service directly on our website! Just navigate to the product or service page and click "Add to Cart" or "Book Now".'
          };
          break;
        case 'greeting':
          response = {
            handled: true,
            message: 'Hello! I am the Northstar Assistant. How can I help you today? I can help with order statuses, returns, and stock checks.'
          };
          break;
        default:
          response = {
            handled: false,
            message: "I didn't understand that. Could you ask about order status, returns, or stock availability?"
          };
      }

      res.json({
        success: true,
        intent: intent.type,
        handled: intent.type !== 'unknown' && response.handled !== false,
        data: response,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to process request',
        timestamp: new Date().toISOString()
      });
    }
  });

  return router;
}
