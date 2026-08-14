import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export interface OrderRecord {
  id: string;
  order_number: string;
  status: 'pending' | 'shipped' | 'delivered';
  created_at: string;
  shipped_at: string | null;
  delivered_at: string | null;
  tracking_number: string | null;
}

const dbPath = path.join(process.cwd(), 'orders_db.json');

export class OrderRepository {
  private getOrders(): OrderRecord[] {
    if (!fs.existsSync(dbPath)) {
      const initialOrders: OrderRecord[] = [
        {
          id: '11111111-1111-1111-1111-111111111111',
          order_number: '123456',
          status: 'shipped',
          created_at: new Date(Date.now() - 86400000).toISOString(),
          shipped_at: new Date(Date.now() - 43200000).toISOString(),
          delivered_at: null,
          tracking_number: 'ABC123456789'
        },
        {
          id: '22222222-2222-2222-2222-222222222222',
          order_number: '654321',
          status: 'pending',
          created_at: new Date().toISOString(),
          shipped_at: null,
          delivered_at: null,
          tracking_number: null
        }
      ];
      fs.writeFileSync(dbPath, JSON.stringify(initialOrders, null, 2));
      return initialOrders;
    }
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  }

  private saveOrders(orders: OrderRecord[]) {
    fs.writeFileSync(dbPath, JSON.stringify(orders, null, 2));
  }

  async createOrder(orderNumber: string): Promise<OrderRecord> {
    const orders = this.getOrders();
    const newOrder: OrderRecord = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(7),
      order_number: orderNumber,
      status: 'pending',
      created_at: new Date().toISOString(),
      shipped_at: null,
      delivered_at: null,
      tracking_number: null
    };
    orders.push(newOrder);
    this.saveOrders(orders);
    return newOrder;
  }

  async findByOrderNumber(orderNumber: string): Promise<OrderRecord | null> {
    const order = this.getOrders().find(o => o.order_number === orderNumber);
    return order || null;
  }

  async findAll(): Promise<OrderRecord[]> {
    return this.getOrders();
  }

  async findByCustomerId(customerId: string): Promise<OrderRecord[]> {
    return this.getOrders();
  }

  async updateStatus(
    orderId: string,
    newStatus: string,
    trackingNumber?: string
  ): Promise<boolean> {
    const orders = this.getOrders();
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
      orders[orderIndex] = {
        ...orders[orderIndex],
        status: newStatus as any,
        tracking_number: trackingNumber || orders[orderIndex].tracking_number
      };
      this.saveOrders(orders);
      return true;
    }
    return false;
  }
}
