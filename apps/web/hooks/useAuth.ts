import { useMutation, useQuery } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { Routes } from "@/lib/routes/routes";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { queryClient } from "@/context/QueryBuilder";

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

  return { signInMutation, signOutMutation, userQuery };
}
