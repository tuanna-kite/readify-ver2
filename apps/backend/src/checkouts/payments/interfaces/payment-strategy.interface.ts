export interface ICreatePaymentRequest {}

export interface ICreatePaymentResponse {}

export interface IVerifyPaymentRequest {}

export interface IVerifyPaymentResponse {}

export interface IPaymentStrategy {
  create(request: ICreatePaymentRequest): Promise<ICreatePaymentResponse>;
  verify(request: IVerifyPaymentRequest): Promise<IVerifyPaymentResponse>;
}
