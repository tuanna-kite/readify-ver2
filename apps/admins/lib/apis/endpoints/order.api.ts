import API_CLIENT from "../api-client";
import { 
  PaginateOrdersParams, 
  UpdateOrderRequest, 
  Order, 
  PaginatedOrdersResponse 
} from "../interfaces/order.interface";

export const orderApi = {
  // Lấy danh sách orders với phân trang
  getPaginatedOrders: async (params: PaginateOrdersParams = {}): Promise<PaginatedOrdersResponse> => {
    const { data } = await API_CLIENT.get("/admin/orders/paginate", { params });
    return data;
  },

  // Lấy order theo ID
  getOrderById: async (id: string): Promise<Order> => {
    const { data } = await API_CLIENT.get(`/admin/orders/${id}`);
    return data;
  },

  // Cập nhật order
  updateOrder: async (id: string, request: UpdateOrderRequest): Promise<Order> => {
    const { data } = await API_CLIENT.patch(`/admin/orders/${id}`, request);
    return data;
  },
}
