import { useMutation, useQuery } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { Routes } from "@/lib/routes/routes";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { queryClient } from "@/context/QueryBuilder";
import { ISignUpData } from '@/lib/apis/interfaces/auth';
import toast from 'react-hot-toast';
import { AxiosError } from "axios";

export function useAuth() {
  const { setUser, signOut } = useAuthStore();
  const router = useRouter();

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
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      // ✅ Store user in Zustand
      router.push(Routes.home); // ✅ Redirect after login
    },
    onError: () => {
      alert("Invalid credentials");
    },
  });

  // ✅ Fetch authenticated user
  const userQuery = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      try {
        const res = await API_CLIENT.get(ApiRoutes.auth.me);
        setUser(res.data);
        return res.data || null;
      } catch (error) {
        console.error("Error fetching user:", error);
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
      console.log("signOut");
      await queryClient.invalidateQueries({ queryKey: ["user"] }); // ✅ Clear React Query cache
      signOut(); // ✅ Clear Zustand store
      router.push(Routes.home); // ✅ Redirect to login page
    },
  });

  const sendEmailVerificationMutation = useMutation({
    mutationFn: async () => {
      await API_CLIENT.post(ApiRoutes.auth.sendEmailVerification);
    },
    onSuccess: async () => {
      alert("Email verification sent");
    },
    onError: () => {
      alert("Error sending email verification");
    },
  });

  // ✅ Mutation for sign up
  const signUpMutation = useMutation({
    mutationFn: async (body: ISignUpData) => {
       await API_CLIENT.post(ApiRoutes.auth.signUp, body);
    },
    onSuccess: async (res) => {
      toast.success("Please check your email to verify your account");
    },
    onError: (error: AxiosError<{message: string}>) => {
      toast.error(error.response?.data?.message || "Sign up failed");
    },
  });

  const verificationEmail = useMutation({
    mutationFn: async (token: string) => {
      const response = await API_CLIENT.post(ApiRoutes.auth.verification, {
        token: token
      });
      return response.data;
    },
    onSuccess: async (res) => {
      toast.success("Verification successful");
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      router.push(Routes.home); // ✅ Redirect after login
    },
    onError: (error: AxiosError<{message: string}>) => {
      toast.error(error.response?.data?.message || "Sign up failed");
    },
  });

  return { signInMutation, signOutMutation, userQuery, signUpMutation, verificationEmail };
}
