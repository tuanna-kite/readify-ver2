import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import {
  CreateCategoryRequest, 
  UpdateCategoryRequest, 
  PaginateCategoriesParams, 
  Category, 
  PaginatedCategoriesResponse 
} from "@/lib/apis/interfaces/category.interface";
import toast from "react-hot-toast";
import { queryClient } from "@/context/QueryBuilder";

export const CATEGORY_QUERY_KEY = {
  categories: ['categories'] as const,
  paginatedCategories: (params: PaginateCategoriesParams) => ['categories', 'paginated', params] as const,
  category: (id: string) => ['categories', id] as const,
};

export function useCategory() {
  const queryClient = useQueryClient();

  // ✅ Mutation for creating category
  const createCategoryMutation = useMutation({
    mutationFn: async (data: CreateCategoryRequest) => {
      const response = await API_CLIENT.post("/admin/categories", data);
      return response;
    },
    onSuccess: () => {
      // Invalidate and refetch categories
      queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEY.categories });
      queryClient.invalidateQueries({ queryKey: ['categories', 'paginated'] });
      toast.success("Tạo danh mục thành công!");
    },
    onError: (error: any) => {
      console.error("Create category error:", error);
      const errorMessage = error.response?.data?.message || "Có lỗi xảy ra khi tạo danh mục";
      toast.error(errorMessage);
    },
  });

  // ✅ Mutation for updating category
  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateCategoryRequest }) => {
      const response = await API_CLIENT.patch(`/admin/categories/${id}`, data);
      return response;
    },
    onSuccess: (_, { id }) => {
      // Invalidate and refetch categories
      queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEY.categories });
      queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEY.category(id) });
      queryClient.invalidateQueries({ queryKey: ['categories', 'paginated'] });
      toast.success("Cập nhật danh mục thành công!");
    },
    onError: (error: any) => {
      console.error("Update category error:", error);
      const errorMessage = error.response?.data?.message || "Có lỗi xảy ra khi cập nhật danh mục";
      toast.error(errorMessage);
    },
  });

  // ✅ Mutation for deleting category
  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      await API_CLIENT.delete(`/admin/categories/${id}`);
    },
    onSuccess: () => {
      // Invalidate and refetch categories
      queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEY.categories });
      queryClient.invalidateQueries({ queryKey: ['categories', 'paginated'] });
      toast.success("Xóa danh mục thành công!");
    },
    onError: (error: any) => {
      console.error("Delete category error:", error);
      const errorMessage = error.response?.data?.message || "Có lỗi xảy ra khi xóa danh mục";
      toast.error(errorMessage);
    },
  });

  return {
    createCategoryMutation,
    updateCategoryMutation,
    deleteCategoryMutation,
  };
}

export function useCategories(params: PaginateCategoriesParams = {}) {
  return useQuery({
    queryKey: CATEGORY_QUERY_KEY.paginatedCategories(params),
    queryFn: async () => {
      try {
        const response = await API_CLIENT.get("/admin/categories/paginate", {
          params: {
            page: params.page || 1,
            limit: params.limit || 10,
            search: params.search || '',
            sortBy: params.sortBy || 'createdAt',
            sortOrder: params.sortOrder || 'DESC',
          }
        });
        return response as PaginatedCategoriesResponse;
      } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
      }
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    retry: 1,
  });
}

export function useCategoryById(id: string) {
  return useQuery({
    queryKey: CATEGORY_QUERY_KEY.category(id),
    queryFn: async () => {
      try {
        const response = await API_CLIENT.get(`/admin/categories/${id}`);
        return response as unknown as Category;
      } catch (error) {
        console.error("Error fetching category:", error);
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    retry: 1,
  });
}
