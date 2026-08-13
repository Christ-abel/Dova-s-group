import { Pool, QueryResult } from 'pg';

export interface StockRecord {
  id: string;
  product_id: string;
  size_variant: string;
  quantity_available: number;
  restock_expected_date: string | null;
}

export class StockRepository {
  constructor(private db: Pool) {}

  async checkAvailability(productId: string, sizeVariant: string): Promise<StockRecord | null> {
    const query = `
      SELECT id, product_id, size_variant, quantity_available, restock_expected_date
      FROM stock
      WHERE product_id = $1 AND size_variant = $2
      LIMIT 1
    `;
    
    const result: QueryResult<StockRecord> = await this.db.query(query, [productId, sizeVariant]);
    return result.rows[0] || null;
  }
}
