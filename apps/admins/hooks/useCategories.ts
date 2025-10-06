import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { categoryApi } from "@/lib/apis/endpoints/category.api";
import { 
  CreateCategoryRequest, 
  UpdateCategoryRequest, 
  PaginateCategoriesParams 
} from "@/lib/apis/interfaces/category.interface";

// Hook để lấy danh sách categories với phân trang
export const usePaginatedCategories = (params: PaginateCategoriesParams = {}) => {
  return useQuery({
    queryKey: ["categories", "paginated", params],
    queryFn: () => categoryApi.getPaginatedCategories(params),
    staleTime: 5 * 60 * 1000, // 5 phút
  });
};

// Hook để lấy category theo ID
export const useCategoryById = (id: string) => {
  return useQuery({
    queryKey: ["categories", id],
    queryFn: () => categoryApi.getCategoryById(id),
    enabled: !!id, // Chỉ chạy khi có id
    staleTime: 5 * 60 * 1000, // 5 phút
  });
};

// Hook để tạo category mới
export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateCategoryRequest) => categoryApi.postCategory(request),
    onSuccess: () => {
      // Invalidate và refetch categories list sau khi tạo thành công
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      console.error("Lỗi khi tạo category:", error);
    },
  });
};

// Hook để cập nhật category
export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: { id: string; request: UpdateCategoryRequest }) => 
      categoryApi.updateCategory(id, request),
    onSuccess: (data, variables) => {
      // Invalidate categories list và category cụ thể
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["categories", variables.id] });
    },
    onError: (error) => {
      console.error("Lỗi khi cập nhật category:", error);
    },
  });
};

// Hook để xóa category
export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => categoryApi.deleteCategory(id),
    onSuccess: (_, id) => {
      // Invalidate categories list và xóa category cụ thể khỏi cache
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.removeQueries({ queryKey: ["categories", id] });
    },
    onError: (error) => {
      console.error("Lỗi khi xóa category:", error);
    },
  });
};
