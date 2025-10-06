import API_CLIENT from "../api-client";
import { 
  CreateCategoryRequest, 
  UpdateCategoryRequest, 
  PaginateCategoriesParams, 
  Category, 
  PaginatedCategoriesResponse 
} from "../interfaces/category.interface";

export const categoryApi = {
  // Tạo category mới
  postCategory: async (request: CreateCategoryRequest): Promise<Category> => {
    const { data } = await API_CLIENT.post("/admin/categories", request);
    return data;
  },

  // Lấy danh sách categories với phân trang
  getPaginatedCategories: async (params: PaginateCategoriesParams = {}): Promise<PaginatedCategoriesResponse> => {
    const { data } = await API_CLIENT.get("/admin/categories/paginate", { params });
    return data;
  },

  // Lấy category theo ID
  getCategoryById: async (id: string): Promise<Category> => {
    const { data } = await API_CLIENT.get(`/admin/categories/${id}`);
    return data;
  },

  // Cập nhật category
  updateCategory: async (id: string, request: UpdateCategoryRequest): Promise<Category> => {
    const { data } = await API_CLIENT.patch(`/admin/categories/${id}`, request);
    return data;
  },

  // Xóa category
  deleteCategory: async (id: string): Promise<void> => {
    await API_CLIENT.delete(`/admin/categories/${id}`);
  },
} 