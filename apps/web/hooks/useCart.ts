import { useMutation, useQuery, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { CART_QUERY_KEY, REVIEW_QUERY_KEY } from '@/lib/apis/utils/query-key';
import { ISignUpData, ISignUpResponse } from '@/lib/apis/interfaces';
import { useCartStore } from '@/store/useCartStore';
import { IProduct } from '@/hooks/useProduct';

interface ICartData {
  referenceId: string;
  type: string;
}

export interface ICart {
  id: string;
  productId: string;
  quantity: number;
  userId: string;
  product: IProduct;
}

export function useCart() {
  const { pushToCart, setListCart, removeFromCart } = useCartStore();
  const queryClient = useQueryClient();

  const getCart = (
    options?: Omit<UseQueryOptions<ICart[], Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery<ICart[], Error>({
      queryKey: [CART_QUERY_KEY.cart],
      queryFn: async () => {
        const response = await API_CLIENT.get<ICart[]>(
          ApiRoutes.cart.cart,
        );
        return response.data;
      },
      ...options,
    });

  const cartMutation = useMutation<ICart, Error, ICartData>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<ICart>(
        ApiRoutes.cart.cart,
        data,
      );
      return response.data;
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: [CART_QUERY_KEY.cart] });
    }
  });

  const deleteCart = useMutation<ICart, Error, string>({
    mutationFn: async (cartId) => {
      const response = await API_CLIENT.delete<ICart>(
        ApiRoutes.cart.cartById(cartId),
      );
      return response.data;
    },
    onSuccess: (res) => {
      removeFromCart(res.id)
    }
  });

  const updateCart = useMutation<ICart, Error, { cartId: string; data: Partial<ICart> }>({
    mutationFn: async ({ cartId, data }) => {
      const response = await API_CLIENT.patch<ICart>(
        ApiRoutes.cart.cartById(cartId),
        data,
      );
      return response.data;
    },
  });

  return {
    getCart,
    deleteCart,
    cartMutation,
    updateCart
  };
}
