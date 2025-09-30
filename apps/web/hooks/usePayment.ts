import { useMutation, useQuery, UseQueryOptions } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import toast from 'react-hot-toast';
import { ELabel, IDataWithPagination, IRequestParams } from '@/lib/apis/interfaces';
import { CATEGORY_QUERY_KEY, PRODUCT_QUERY_KEY } from '@/lib/apis/utils/query-key';
import { IAuthor } from '@/hooks/useAuthors';
import { IRequestProduct } from "./useProduct";


export interface IPayment {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  orderId: string
  amount: string
  currency: string
  provider: string
  payUrl: string
  deeplink: string
  qrCodeUrl: string
  deeplinkMiniApp: any
  status: any
  metadata: any
  order: Order
}

export interface Order {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  status: string
  note: any
  userId: string
  metadata: any
  code: string
}

export enum EStatus {
  pending = 'PENDING',
  success = 'success',
  failed = 'failed',
  cancelled = 'CANCELLED'
}

export interface IPromotion {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  name: string
  code: string
  description: any
  type: string
  value: number
  validFrom: any
  validTo: any
  usageLimit: any
  usageCount: number
  minimumOrderAmount: any
  status: string
  isForNewCustomers: boolean
  isCombinable: boolean
  products: any[]
  categories: any[]
  rules: any[]
}


export function usePayment() {
  const getPayment = (params: IRequestParams, options?: Omit<UseQueryOptions<IDataWithPagination<IPayment[]>, Error>, 'queryKey' | 'queryFn'>) => useQuery({
    queryKey: [PRODUCT_QUERY_KEY.products, params],
    queryFn: async () => {
      const response = await API_CLIENT.get<IDataWithPagination<IPayment[]>>(ApiRoutes.payment.paymentPaginate, {
        params: params
      });
      return response.data;
    },
    ...options
  });

  const getPromotions = (params?: any, options?: Omit<UseQueryOptions<IPromotion[], Error>, 'queryKey' | 'queryFn'>) => useQuery({
    queryKey: [PRODUCT_QUERY_KEY.products, params],
    queryFn: async () => {
      const response = await API_CLIENT.get<IPromotion[]>(ApiRoutes.payment.promotions, {
        params: params
      });
      return response.data;
    },
    ...options
  });

  return {
    getPayment,
    getPromotions
  };
}
