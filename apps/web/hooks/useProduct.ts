import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { useQuery } from '@tanstack/react-query';

export function useProduct() {
  // const bestSellersQuery = useQuery({
  //   queryKey: ["BestSellers"],
  //   queryFn: async () => {
  //     try {
  //       const res = await API_CLIENT.get(ApiRoutes.products.bestSellers);
  //       return res.data || null;
  //     } catch (error) {
  //       console.error("Error fetching user:", error);
  //       return null;
  //     }
  //   },
  //   staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  //   retry: false,
  // });
  //
  // return {bestSellersQuery}
}