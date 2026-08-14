import { Router, Request, Response } from 'express';
import { OrderRepository } from '../repositories/OrderRepository';

const router = Router();
const orderRepository = new OrderRepository();

// GET all orders
router.get('/orders', async (req: Request, res: Response) => {
  try {
    const orders = await orderRepository.findAll();
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// PATCH order status
router.patch('/orders/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['pending', 'shipped', 'delivered'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const updated = await orderRepository.updateStatus(id, status);
    if (updated) {
      res.json({ success: true, message: `Order ${id} updated to ${status}` });
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

export default router;
