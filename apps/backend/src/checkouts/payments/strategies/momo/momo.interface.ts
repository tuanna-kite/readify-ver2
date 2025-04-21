import { ELanguage, EPayType, ERequestType } from './momo.enum';

 interface IItem {
  id: string;
  name: string;
  imageUrl?: string;
  description?: string;
  category?: string;
  currency: string;
  quantity: number;
  totalAmount: number;
  purchaseAmount: number;
  manufacturer?: string;
  unit?: string;
  taxAmount?: number;
}

 interface IDeliveryInfo {
  deliveryAddress?: string;
  deliveryFee?: string;
  quantity?: string;
}

 interface IUserInfo {
  name?: string;
  phoneNumber?: string;
  email?: string;
}

 interface IRefundTrans {
  orderId: string;
  amount: number;
  resultCode: number;
  transId: number;
  createdTime: number;
}

// Request
export interface IMomoCreatePaymentRequest {
  partnerCode: string;
  subPartnerCode?: string;
  partnerName?: string;
  storeId?: string;
  requestId: string;
  amount: number;
  orderId: string;
  orderInfo: string;
  orderGroupId?: string;
  redirectUrl: string;
  ipnUrl: string;
  requestType: ERequestType;
  extraData: string;
  items?: IItem[];
  deliveryInfo?: IDeliveryInfo;
  userInfo?: IUserInfo;
  autoCapture?: boolean;
  lang: ELanguage;
  signature: string;
}

// Response
export interface IMomoCreatePaymentResponse {
  partnerCode: string;
  requestId: string;
  orderId: string;
  amount: number;
  responseTime: number;
  message: string;
  resultCode: number;
  payUrl: string;
  deeplink?: string;
  qrCodeUrl?: string;
  deeplinkMiniApp?: string;
  signature?: string;
}