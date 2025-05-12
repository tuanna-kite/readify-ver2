import { useMutation, useQuery, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { CART_QUERY_KEY, ORDER_QUERY_KEY, PRODUCT_QUERY_KEY, REVIEW_QUERY_KEY } from '@/lib/apis/utils/query-key';
import { IDataWithPagination, ISignUpData, ISignUpResponse } from '@/lib/apis/interfaces';
import { useCartStore } from '@/store/useCartStore';
import { ExtentProduct, IProduct, IRequestProduct } from '@/hooks/useProduct';
import { IUser } from '@/context/AuthProvider';
import { IOrderResponse } from '@/hooks/useOrders';

export interface IReadData {
  productId: string
  chapter: number
  page: number
  status: string
  metadata: {
    note: string;
  }
}

export interface IFavorites {
  referenceId: string
  type: string
}

export function useReadProgress() {

  const readProgressMutation = useMutation<IOrderResponse, Error, Partial<IReadData>>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<IOrderResponse>(
        ApiRoutes.read.read,
        data,
      );
      return response.data;
    },
    onSuccess: (res) => {
    }
  });

  const getRead = (params: IRequestProduct, options?: Omit<UseQueryOptions<IDataWithPagination<ExtentProduct[]>, Error>, 'queryKey' | 'queryFn'>) => useQuery({
    queryKey: [PRODUCT_QUERY_KEY.exclusive, params],
    queryFn: async () => {
      const response = await API_CLIENT.get<IDataWithPagination<ExtentProduct[]>>(ApiRoutes.read.readPagination, {
        params: params
      });
      return response.data;
    },
    ...options
  });

  const getReadById = (id?: string, options?: Omit<UseQueryOptions<IProduct, Error>, 'queryKey' | 'queryFn'>) => useQuery({
    queryKey: [PRODUCT_QUERY_KEY.exclusive, id],
    queryFn: async () => {
      const response = await API_CLIENT.get<IProduct>(ApiRoutes.read.readById(id));
      return response.data;
    },
    ...options
  });


  return {
    readProgressMutation,
    getRead,
    getReadById
  };
}
