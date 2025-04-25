import { useMutation, useQuery, UseQueryOptions, useQueryClient } from '@tanstack/react-query';
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { CART_QUERY_KEY, ORDER_QUERY_KEY, REVIEW_QUERY_KEY } from '@/lib/apis/utils/query-key';
import { ISignUpData, ISignUpResponse } from '@/lib/apis/interfaces';
import { useCartStore } from '@/store/useCartStore';
import { IProduct } from '@/hooks/useProduct';
import { IUser } from '@/context/AuthProvider';

interface IChangePasswordData {
  currentPassword: string;
  newPassword: string;
}
export function useUsers() {

  const queryClient = useQueryClient();

  const patchUserMutation = useMutation<IUser, Error, Partial<IUser>>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.patch<IUser>(
        ApiRoutes.users.userMe,
        data,
      );
      return response.data;
    },
    onSuccess: (res) => {
    }
  });

  const changePasswordMutation = useMutation<IUser, Error, IChangePasswordData>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<IUser>(
        ApiRoutes.users.changePassword,
        data,
      );
      return response.data;
    }
  })

  const changeAvatarMutation = useMutation<IUser, Error, IChangePasswordData>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.patch<IUser>(
        ApiRoutes.users.changePassword,
        data,
      );
      return response.data;
    }
  })

  return {
    patchUserMutation,
    changePasswordMutation,
    changeAvatarMutation
  };
}
