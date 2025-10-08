import { useQuery } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { IRequestParams } from "@/lib/apis/interfaces";
import { CATEGORY_QUERY_KEY } from "@/lib/apis/utils/query-key";

export interface ICategory {
  slug: string;
  description: string;
  name: string;
  parentId: any;
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
}

export function useCategory() {
  const getCategories = (params?: IRequestParams) =>
    useQuery({
      queryKey: [CATEGORY_QUERY_KEY.categories, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<ICategory[]>(
          ApiRoutes.categories.categories,
          {
            params: params,
          },
        );
        return response.data;
      },
    });

  const getCategoryBySlug = (slug?: string) =>
    useQuery({
      queryKey: [CATEGORY_QUERY_KEY.categories, slug],
      queryFn: async () => {
        const response = await API_CLIENT.get<ICategory>(
          ApiRoutes.categories.detail(slug ?? ""),
        );
        return response.data;
      },
    });

  return {
    getCategories,
    getCategoryBySlug,
  };
}
