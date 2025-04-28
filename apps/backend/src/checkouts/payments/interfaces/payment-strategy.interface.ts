export interface ICreatePaymentRequest {
  orderId: string;
  orderCode: string;
  amount: number;
  orderInfo: string;
  extraData?: string;
  currency: string;
}

export interface ICreatePaymentResponse {
  message: string;
  payUrl: string;
  deeplink?: string;
  qrCodeUrl?: string;
  deeplinkMiniApp?: string;
}

export interface IVerifyPaymentRequest {}

export interface IVerifyPaymentResponse {}

export interface IPaymentStrategy {
  create(request: ICreatePaymentRequest): Promise<ICreatePaymentResponse>;
  verify(request: IVerifyPaymentRequest): Promise<IVerifyPaymentResponse>;
  ipn<T>(data: any): {
    status: string;
    message?: string;
    data?: T;
  };
}
