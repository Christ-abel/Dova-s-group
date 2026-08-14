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

const mockReturns: ReturnRecord[] = [
  {
    id: 'return-1',
    order_id: '33333333-3333-3333-3333-333333333333',
    return_number: 'RET-001',
    reason: 'Wrong size',
    status: 'initiated',
    initiated_at: new Date().toISOString(),
    refunded_at: null,
    refund_amount: null
  }
];

export class ReturnRepository {
  async findByReturnNumber(returnNumber: string): Promise<ReturnRecord | null> {
    const ret = mockReturns.find(r => r.return_number === returnNumber);
    return ret || null;
  }
}
