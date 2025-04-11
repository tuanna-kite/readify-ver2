import { useMutation, useQuery } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import toast from 'react-hot-toast';
import { IDataWithPagination, IRequestParams } from '@/lib/apis/interfaces/auth';
import { CATEGORY_QUERY_KEY } from '@/lib/apis/utils/query-key';

export interface ICategory {
  slug: string
  name: string
  parentId: any
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
}

export function useCategory() {
  const getCategories = (params: IRequestParams) => useQuery({
    queryKey: [CATEGORY_QUERY_KEY.categories, params],
    queryFn: async () => {
      const response = await API_CLIENT.get<IDataWithPagination<ICategory[]>>(ApiRoutes.categories.categoriesPaginate, {
        params: params
      });
      return response.data;
    }
  });

  return {
    getCategories,
  };
}
