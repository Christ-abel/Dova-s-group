export interface StockRecord {
  id: string;
  product_id: string;
  size_variant: string;
  quantity_available: number;
  restock_expected_date: string | null;
}

const mockStock: StockRecord[] = [
  { id: 'stock-1', product_id: 'MacBook Pro', size_variant: '16GB', quantity_available: 5, restock_expected_date: null },
  { id: 'stock-2', product_id: 'MacBook Pro', size_variant: '32GB', quantity_available: 0, restock_expected_date: null },
  { id: 'stock-3', product_id: 'ThinkPad X1', size_variant: '16GB', quantity_available: 2, restock_expected_date: null },
  { id: 'stock-4', product_id: 'HP Envy', size_variant: '16GB', quantity_available: 10, restock_expected_date: null },
  { id: 'stock-5', product_id: 'Asus ROG', size_variant: '32GB', quantity_available: 3, restock_expected_date: null }
];

export class StockRepository {
  async checkAvailability(productId: string, sizeVariant: string): Promise<StockRecord | null> {
    const stock = mockStock.find(s => s.product_id === productId && s.size_variant === sizeVariant);
    return stock || null;
  }
}
