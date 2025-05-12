import { useMutation, useQuery, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { CART_QUERY_KEY, ORDER_QUERY_KEY, PRODUCT_QUERY_KEY, REVIEW_QUERY_KEY } from '@/lib/apis/utils/query-key';
import { IDataWithPagination, IRequestParams, ISignUpData, ISignUpResponse } from '@/lib/apis/interfaces';
import { useCartStore } from '@/store/useCartStore';
import { ExtentProduct, IProduct } from '@/hooks/useProduct';
import { ICart } from '@/hooks/useCart';

interface IOrderData {
  items: {
    referenceId: string;
    type: string;
  }[];
  isCart: boolean;
  promotionIds?: string[]
}
export interface IOrderResponse {
  note: string
  userId: string
  metadata: any
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  status: string
  items: Item[]
  payment: Payment
  code: string
}

export interface Item extends IProduct{
  orderId: string
  type: string
  referenceId: string
  price: number
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  product: IProduct
}

export interface Payment {
  orderId: string
  amount: number
  currency: string
  provider: string
  payUrl: string
  deeplink: string
  qrCodeUrl: string
  deeplinkMiniApp: any
  status: any
  metadata: any
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
}

export interface IUpdateOrder {
  status: string;
  note: string;
  metadata: any
}


export function useOrders() {

  const queryClient = useQueryClient();

  const ordersMutation = useMutation<IOrderResponse, Error, IOrderData>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<IOrderResponse>(
        ApiRoutes.orders.orders,
        data,
      );
      return response.data;
    },
    onSuccess: (res) => {
    }
  });


  const getOrder = (params: IRequestParams, options?: Omit<UseQueryOptions<IOrderResponse, Error>, 'queryKey' | 'queryFn'>) => useQuery({
    queryKey: [ORDER_QUERY_KEY.orders, params],
    queryFn: async () => {
      const response = await API_CLIENT.get<IOrderResponse>(ApiRoutes.orders.ordersPaginate);
      return response.data;
    },
    ...options
  })

  const getOrderItems = (params: IRequestParams, options?: Omit<UseQueryOptions<IDataWithPagination<ExtentProduct[]>, Error>, 'queryKey' | 'queryFn'>) => useQuery({
    queryKey: [ORDER_QUERY_KEY.orders, params],
    queryFn: async () => {
      const response = await API_CLIENT.get<IDataWithPagination<ExtentProduct[]>>(ApiRoutes.orders.ordersItemsPaginate);
      return response.data;
    },
    ...options
  })


  const getOrderById = (id: string, options?: Omit<UseQueryOptions<IOrderResponse, Error>, 'queryKey' | 'queryFn'>) => useQuery({
    queryKey: [ORDER_QUERY_KEY.orders, id],
    queryFn: async () => {
      const response = await API_CLIENT.get<IOrderResponse>(ApiRoutes.orders.orderById(id));
      return response.data;
    },
    ...options
  })

  const updateOrder = useMutation<IOrderResponse, Error, { orderId?: string; data: Partial<IUpdateOrder> }>({
    mutationFn: async ({ orderId, data }) => {
      const response = await API_CLIENT.patch<IOrderResponse>(
        ApiRoutes.orders.orderById(orderId),
        data,
      );
      return response.data;
    },
  });

  return {
    ordersMutation,
    getOrderById,
    getOrder,
    updateOrder,
    getOrderItems
  };
}
