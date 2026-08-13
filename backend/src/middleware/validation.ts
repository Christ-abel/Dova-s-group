import { Request, Response, NextFunction } from 'express';

export function validateRequest(field: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.body[field]) {
      return res.status(400).json({
        success: false,
        error: `Missing required field: ${field}`,
        timestamp: new Date().toISOString()
      });
    }
    
    if (typeof req.body[field] === 'string' && req.body[field].length > 500) {
      return res.status(400).json({
        success: false,
        error: `Field ${field} exceeds maximum length of 500 characters.`,
        timestamp: new Date().toISOString()
      });
    }

    next();
  };
}
