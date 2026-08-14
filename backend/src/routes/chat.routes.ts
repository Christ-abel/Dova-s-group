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
                message: 'Please provide both the laptop model (e.g., MacBook Pro) and the spec (e.g., 16GB, 512GB).'
             };
          }
          break;
        case 'how_to_order':
          response = {
            handled: true,
            message: 'To buy a laptop or book a repair, you can tell me what you need right here in the chat (for example, "I want to buy a MacBook Pro 16GB" or "I need to book a screen repair"), or you can contact our team at repairs@northstar.com or 1-800-NORTHSTAR.'
          };
          break;
        case 'place_order':
          if (intent.extractedData.productId) {
            const ticketNumber = Math.floor(100000 + Math.random() * 900000).toString();
            await orderService.createOrder(ticketNumber);
            response = {
              handled: true,
              message: `Great! I have created an order ticket for your ${intent.extractedData.productId}. Your ticket number is ${ticketNumber}. Our sales team will review this and contact you shortly to finalize your order.`
            };
          } else {
            response = {
              handled: false,
              message: 'I see you want to place an order. Please let me know which laptop model you want to buy (for example, HP Envy, MacBook Pro, or Asus ROG).'
            };
          }
          break;
        case 'greeting':
          response = {
            handled: true,
            message: 'Hello! Welcome to Northstar Laptops & Repair. I am your assistant here to help. Here is what I can do for you:\n- Book a repair or buy a laptop (just say "how to order")\n- Track your repair/order (just provide your order number, e.g., 123456)\n- Check a return status (provide your return number, e.g., RET-001)\n- Check laptop stock (e.g., "Do you have the MacBook Pro in 16GB?")\n\nWhat can I assist you with today?'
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
