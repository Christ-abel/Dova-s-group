import { ReturnRepository } from '../repositories/ReturnRepository';

export class ReturnService {
  constructor(private returnRepo: ReturnRepository) {}

  async getReturnStatus(returnNumber: string): Promise<any> {
    try {
      const returnRecord = await this.returnRepo.findByReturnNumber(returnNumber);

      if (!returnRecord) {
        return {
          found: false,
          error: `No return found with number ${returnNumber}`
        };
      }

      const statusMessages: Record<string, string> = {
        initiated: 'Your return has been initiated. Please ship the item back.',
        shipped_back: 'We see your return is on its way back to us.',
        received: 'We have received your return and are processing it.',
        refunded: `Your refund of $${returnRecord.refund_amount} has been issued.`
      };

      return {
        found: true,
        returnNumber: returnRecord.return_number,
        status: returnRecord.status,
        statusMessage: statusMessages[returnRecord.status],
        refundAmount: returnRecord.refund_amount
      };
    } catch (error) {
      return {
        found: false,
        error: 'Failed to fetch return status. Please try again later.'
      };
    }
  }
}
