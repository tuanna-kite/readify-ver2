import { useMutation, useQuery } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { useAuthStore } from "@/store/useAuthStore";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { queryClient } from "@/context/QueryBuilder";
import { ISignUpData, ISignUpResponse } from "@/lib/apis/interfaces";
import toast from "react-hot-toast";
import { USER_QUERY_KEY } from "@/lib/apis/utils/query-key";
import { useCartStore } from '@/store/useCartStore';

export function useAuth() {
  const { setUser, signOut } = useAuthStore();
  const {clearCart} = useCartStore();

  const signInGoogleMutation = useMutation({
    mutationFn: async (idToken: string) => {
      // Login and save tokens in HttpCookies
      await API_CLIENT.post(ApiRoutes.auth.signInGoogle, {
        idToken
      });

      // Get User and forward to onSuccess
      const getUserRes = await API_CLIENT.get(ApiRoutes.auth.me);
      return getUserRes.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [USER_QUERY_KEY.user] });
      // ✅ Store user in Zustand
      // router.push(Routes.home); // ✅ Redirect after login
    },
    onError: () => {
      toast.error("Thông tin đăng nhập không hợp lệ");
    },
  });

  // ✅ Mutation for sign in
  const signInMutation = useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      // Login and save tokens in HttpCookies
      await API_CLIENT.post(ApiRoutes.auth.signIn, {
        email,
        password,
      });

      // Get User and forward to onSuccess
      const getUserRes = await API_CLIENT.get(ApiRoutes.auth.me);
      return getUserRes.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [USER_QUERY_KEY.user] });
      // ✅ Store user in Zustand
      // router.push(Routes.home); // ✅ Redirect after login
    },
    onError: () => {
      toast.error("Thông tin đăng nhập không hợp lệ");
    },
  });

  // ✅ Fetch authenticated user
  const userQuery = useQuery({
    queryKey: [USER_QUERY_KEY.user],
    queryFn: async () => {
      try {
        const res = await API_CLIENT.get(ApiRoutes.auth.me);
        setUser(res.data);
        return res.data || null;
      } catch (error) {
        // console.error("Error fetching user:", error);
        return null;
      }
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    retry: false,
  });

  // ✅ Mutation for logout
  const signOutMutation = useMutation({
    mutationFn: async () => {
      await API_CLIENT.post("/auth/sign-out"); // ✅ Call logout API
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [USER_QUERY_KEY.user] }); // ✅ Clear React Query cache
      signOut(); // ✅ Clear Zustand store
      clearCart()
      toast.success("Đăng xuất thành công");
    },
  });

  // ✅ Mutation for email verification
  const sendEmailVerificationMutation = useMutation({
    mutationFn: async () => {
      await API_CLIENT.post(ApiRoutes.auth.sendEmailVerification);
    },
    onSuccess: async () => {
      toast.success("Email xác thực đã được gửi");
    },
    onError: () => {
      toast.error("Lỗi khi gửi email xác thực");
    },
  });

  // ✅ Mutation for sign up
  const signUpMutation = useMutation<ISignUpResponse, Error, ISignUpData>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<ISignUpResponse>(
        ApiRoutes.auth.signUp,
        data,
      );
      return response.data;
    },
  });

  // ✅ Mutation for forgot password
  const forgotPasswordMutation = useMutation<any, Error, Partial<ISignUpData>>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<ISignUpResponse>(
        ApiRoutes.auth.forgotPassword,
        data,
      );
      return response.data;
    },
  });

  return {
    signInMutation,
    signOutMutation,
    userQuery,
    signUpMutation,
    sendEmailVerificationMutation,
    forgotPasswordMutation,
    signInGoogleMutation
  };
}
