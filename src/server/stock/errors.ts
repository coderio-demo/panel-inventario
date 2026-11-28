export type StockErrorCode =
  | 'PRODUCT_NOT_FOUND'
  | 'INVALID_QUANTITY'
  | 'REASON_REQUIRED'
  | 'OPERATOR_REQUIRED'
  | 'NO_CHANGE';

const STATUS: Record<StockErrorCode, number> = {
  PRODUCT_NOT_FOUND: 404,
  INVALID_QUANTITY: 400,
  REASON_REQUIRED: 400,
  OPERATOR_REQUIRED: 400,
  NO_CHANGE: 409,
};

export class StockError extends Error {
  readonly code: StockErrorCode;

  constructor(code: StockErrorCode, message: string) {
    super(message);
    this.name = 'StockError';
    this.code = code;
  }

  get status(): number {
    return STATUS[this.code];
  }
}
