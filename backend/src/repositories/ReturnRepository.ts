import { Pool, QueryResult } from 'pg';

export interface ReturnRecord {
  id: string;
  order_id: string;
  return_number: string;
  reason: string;
  status: 'initiated' | 'shipped_back' | 'received' | 'refunded';
  initiated_at: string;
  refunded_at: string | null;
  refund_amount: number | null;
}

export class ReturnRepository {
  constructor(private db: Pool) {}

  async findByReturnNumber(returnNumber: string): Promise<ReturnRecord | null> {
    const query = `
      SELECT id, order_id, return_number, reason, status, initiated_at, 
             refunded_at, refund_amount
      FROM returns
      WHERE return_number = $1
      LIMIT 1
    `;
    
    const result: QueryResult<ReturnRecord> = await this.db.query(query, [returnNumber]);
    return result.rows[0] || null;
  }
}
