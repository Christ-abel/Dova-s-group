import { Pool, QueryResult } from 'pg';

export interface OrderRecord {
  id: string;
  order_number: string;
  status: 'pending' | 'shipped' | 'delivered';
  created_at: string;
  shipped_at: string | null;
  delivered_at: string | null;
  tracking_number: string | null;
}

export class OrderRepository {
  constructor(private db: Pool) {}

  async findByOrderNumber(orderNumber: string): Promise<OrderRecord | null> {
    const query = `
      SELECT id, order_number, status, created_at, shipped_at, 
             delivered_at, tracking_number
      FROM orders
      WHERE order_number = $1
      LIMIT 1
    `;
    
    const result: QueryResult<OrderRecord> = await this.db.query(query, [orderNumber]);
    return result.rows[0] || null;
  }

  async findByCustomerId(customerId: string): Promise<OrderRecord[]> {
    const query = `
      SELECT id, order_number, status, created_at, shipped_at, 
             delivered_at, tracking_number
      FROM orders
      WHERE customer_id = $1
      ORDER BY created_at DESC
    `;
    
    const result: QueryResult<OrderRecord> = await this.db.query(query, [customerId]);
    return result.rows;
  }

  async updateStatus(
    orderId: string,
    newStatus: string,
    trackingNumber?: string
  ): Promise<void> {
    const query = `
      UPDATE orders
      SET status = $1, tracking_number = $2, last_updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
    `;
    
    await this.db.query(query, [newStatus, trackingNumber || null, orderId]);
  }
}
