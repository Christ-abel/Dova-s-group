import { StockRepository } from '../repositories/StockRepository';

export class StockService {
  constructor(private stockRepo: StockRepository) {}

  async checkAvailability(productId: string, sizeVariant: string): Promise<any> {
    try {
      if (!productId || !sizeVariant) {
        return {
          found: false,
          error: 'Please provide both product ID and size.'
        };
      }

      const stock = await this.stockRepo.checkAvailability(productId, sizeVariant);

      if (!stock) {
        return {
          found: false,
          error: `Product ${productId} in size ${sizeVariant} not found in our catalog.`
        };
      }

      if (stock.quantity_available > 0) {
        return {
          found: true,
          statusMessage: `Yes, we have ${productId} in size ${sizeVariant} in stock!`,
          inStock: true,
          quantity: stock.quantity_available
        };
      } else {
        return {
          found: true,
          statusMessage: `Sorry, ${productId} in size ${sizeVariant} is currently out of stock.` + 
                         (stock.restock_expected_date ? ` Expected restock on ${stock.restock_expected_date}.` : ''),
          inStock: false,
          restockDate: stock.restock_expected_date
        };
      }
    } catch (error) {
      return {
        found: false,
        error: 'Failed to fetch stock availability. Please try again later.'
      };
    }
  }
}
