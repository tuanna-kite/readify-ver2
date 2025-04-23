import { useMutation, useQuery, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { CART_QUERY_KEY, ORDER_QUERY_KEY, REVIEW_QUERY_KEY } from '@/lib/apis/utils/query-key';
import { ISignUpData, ISignUpResponse } from '@/lib/apis/interfaces';
import { useCartStore } from '@/store/useCartStore';
import { IProduct } from '@/hooks/useProduct';

interface IOrderData {
  items: {
    referenceId: string;
    type: string;
  }[];
  isCart: boolean;
}

export interface ICart {
  id: string;
  productId: string;
  quantity: number;
  userId: string;
  product: IProduct;
}

export function useOrders() {

  const queryClient = useQueryClient();

  const ordersMutation = useMutation<ICart, Error, IOrderData>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<ICart>(
        ApiRoutes.orders.orders,
        data,
      );
      return response.data;
    },
    onSuccess: (res) => {
    }
  });

  return {
    ordersMutation,
  };
}
