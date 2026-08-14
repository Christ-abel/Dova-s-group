import { OrderRepository } from '../repositories/OrderRepository';

export class OrderService {
  constructor(private orderRepo: OrderRepository) {}

  async createOrder(orderNumber: string) {
    return await this.orderRepo.createOrder(orderNumber);
  }

  async getOrderStatus(orderNumber: string): Promise<{
    found: boolean;
    orderNumber?: string;
    status?: string;
    statusMessage?: string;
    trackingLink?: string;
    estimatedDelivery?: string;
    error?: string;
  }> {
    try {
      const order = await this.orderRepo.findByOrderNumber(orderNumber);

      if (!order) {
        return {
          found: false,
          error: `No order found with number ${orderNumber}`
        };
      }

      const statusMessages: Record<string, string> = {
        pending: 'Your order is being prepared for shipment.',
        shipped: `Your order is on its way! Tracking: ${order.tracking_number}`,
        delivered: 'Your order has been delivered.'
      };

      return {
        found: true,
        orderNumber: order.order_number,
        status: order.status,
        statusMessage: statusMessages[order.status],
        trackingLink: order.tracking_number 
          ? `https://track.northstar.com/${order.tracking_number}`
          : undefined,
        estimatedDelivery: this.calculateEstimatedDelivery(order)
      };
    } catch (error) {
      return {
        found: false,
        error: 'Failed to fetch order status. Please try again later.'
      };
    }
  }

  private calculateEstimatedDelivery(order: any): string {
    if (order.delivered_at) return order.delivered_at;
    if (order.shipped_at) {
      const shippedDate = new Date(order.shipped_at);
      const estimatedDate = new Date(shippedDate.getTime() + 5 * 24 * 60 * 60 * 1000);
      return estimatedDate.toISOString().split('T')[0];
    }
    return 'Not yet shipped';
  }
}
