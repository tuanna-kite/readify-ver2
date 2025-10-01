export enum EPaymentMethod {
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  E_WALLET = 'E_WALLET',
  COD = 'COD',
}

export enum EPaymentProvider {
  MOMO = 'MOMO',
  VNPAY  = 'VNPAY',
  MANUAL  = 'MANUAL',
}

export const EPaymentMethodMapProvider: Record<EPaymentMethod, EPaymentProvider[]> = {
  [EPaymentMethod.CREDIT_CARD]: [EPaymentProvider.MOMO],
  [EPaymentMethod.DEBIT_CARD]: [EPaymentProvider.MOMO],
  [EPaymentMethod.BANK_TRANSFER]: [EPaymentProvider.VNPAY],
  [EPaymentMethod.E_WALLET]: [EPaymentProvider.MOMO],
  [EPaymentMethod.COD]: [],
}