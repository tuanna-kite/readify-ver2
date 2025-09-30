import { useMutation, useQueryClient } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { IUser } from "@/context/AuthProvider";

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
    onSuccess: (res) => {},
  });

  const changePasswordMutation = useMutation<IUser, Error, IChangePasswordData>(
    {
      mutationFn: async (data) => {
        const response = await API_CLIENT.post<IUser>(
          ApiRoutes.users.changePassword,
          data,
        );
        return response.data;
      },
    },
  );

  const changeAvatarMutation = useMutation<IUser, Error, any>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.patch<IUser>(
        ApiRoutes.users.changeAvatar,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      return response.data;
    },
  });

  return {
    patchUserMutation,
    changePasswordMutation,
    changeAvatarMutation,
  };
}
