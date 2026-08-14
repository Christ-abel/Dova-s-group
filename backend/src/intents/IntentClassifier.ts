export interface UserInput {
  message: string;
  customerId?: string;
}

export interface ClassifiedIntent {
  type: 'order_status' | 'return_question' | 'stock_check' | 'how_to_order' | 'place_order' | 'greeting' | 'unknown';
  confidence: number;
  extractedData: Record<string, string>;
}

export class IntentClassifier {
  classify(input: UserInput): ClassifiedIntent {
    const message = input.message.toLowerCase();

    if (this.matchesHowToOrderPattern(message)) {
      return {
        type: 'how_to_order',
        confidence: 0.9,
        extractedData: {}
      };
    }

    if (this.matchesGreetingPattern(message)) {
      return {
        type: 'greeting',
        confidence: 0.9,
        extractedData: {}
      };
    }

    if (this.matchesPlaceOrderPattern(message)) {
      const productId = this.extractProductId(message);
      return {
        type: 'place_order',
        confidence: productId ? 0.95 : 0.8,
        extractedData: { productId }
      };
    }

    if (this.matchesOrderStatusPattern(message)) {
      const orderNumber = this.extractOrderNumber(message);
      return {
        type: 'order_status',
        confidence: orderNumber ? 0.95 : 0.40,
        extractedData: { orderNumber }
      };
    }

    if (this.matchesReturnPattern(message)) {
      const returnNumber = this.extractReturnNumber(message);
      return {
        type: 'return_question',
        confidence: returnNumber ? 0.92 : 0.40,
        extractedData: { returnNumber }
      };
    }

    if (this.matchesStockPattern(message)) {
      const productId = this.extractProductId(message);
      const size = this.extractSize(message);
      return {
        type: 'stock_check',
        confidence: (productId && size) ? 0.90 : 0.40,
        extractedData: { productId, size }
      };
    }

    return {
      type: 'unknown',
      confidence: 0,
      extractedData: {}
    };
  }

  private matchesOrderStatusPattern(message: string): boolean {
    const patterns = [
      /where.*order/i,
      /status.*order/i,
      /track/i,
      /shipped/i,
      /delivered/i,
      /when.*arrive/i,
      /order #?\d+/i,
      /what's my order status/i
    ];
    return patterns.some(p => p.test(message));
  }

  private matchesHowToOrderPattern(message: string): boolean {
    const patterns = [
      /how.*order/i,
      /place.*order/i,
      /book.*service/i,
      /how.*book/i,
      /new order/i
    ];
    return patterns.some(p => p.test(message));
  }

  private matchesGreetingPattern(message: string): boolean {
    const patterns = [
      /^hi\b/i,
      /^hello\b/i,
      /^hey\b/i,
      /good morning/i,
      /good afternoon/i
    ];
    return patterns.some(p => p.test(message));
  }

  private matchesPlaceOrderPattern(message: string): boolean {
    const patterns = [
      /i want.*(buy|laptop|macbook|thinkpad|xps|hp|asus|acer)/i,
      /order a /i,
      /can i buy/i,
      /purchase/i
    ];
    return patterns.some(p => p.test(message));
  }

  private matchesReturnPattern(message: string): boolean {
    const patterns = [
      /return/i,
      /refund/i,
      /exchange/i,
      /how.*return/i,
      /when.*refund/i
    ];
    return patterns.some(p => p.test(message));
  }

  private matchesStockPattern(message: string): boolean {
    const patterns = [
      /stock/i,
      /available/i,
      /in stock/i,
      /restock/i,
      /size/i,
      /do you have/i
    ];
    return patterns.some(p => p.test(message));
  }

  private extractOrderNumber(message: string): string {
    const match = message.match(/#?(\d{6,10})/);
    return match ? match[1] : '';
  }

  private extractReturnNumber(message: string): string {
    const match = message.match(/(RET|RETURN)[\-]?(\d+)/i);
    return match ? `${match[1]}-${match[2]}`.toUpperCase() : '';
  }

  private extractProductId(message: string): string {
    if (/macbook/i.test(message) || /apple/i.test(message)) return 'MacBook Pro';
    if (/thinkpad/i.test(message) || /lenovo/i.test(message)) return 'ThinkPad X1';
    if (/xps/i.test(message) || /dell/i.test(message)) return 'Dell XPS';
    if (/hp/i.test(message)) return 'HP Envy';
    if (/asus/i.test(message) || /rog/i.test(message)) return 'Asus ROG';
    if (/acer/i.test(message)) return 'Acer Swift';

    const match = message.match(/product[\s-]?(\w+)|\b([A-Z]{3}\d{3})\b/i);
    return match ? (match[1] || match[2]).toUpperCase() : '';
  }

  private extractSize(message: string): string {
    const match = message.match(/\b(\d{1,4}(GB|TB))\b/i);
    return match ? match[1].toUpperCase() : '';
  }
}
