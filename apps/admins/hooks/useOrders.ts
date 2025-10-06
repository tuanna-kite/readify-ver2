import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { orderApi } from "@/lib/apis/endpoints/order.api";
import { 
  UpdateOrderRequest, 
  PaginateOrdersParams 
} from "@/lib/apis/interfaces/order.interface";

// Hook để lấy danh sách orders với phân trang
export const usePaginatedOrders = (params: PaginateOrdersParams = {}) => {
  return useQuery({
    queryKey: ["orders", "paginated", params],
    queryFn: () => orderApi.getPaginatedOrders(params),
    staleTime: 2 * 60 * 1000, // 2 phút (orders thay đổi thường xuyên hơn)
  });
};

// Hook để lấy order theo ID
export const useOrderById = (id: string) => {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: () => orderApi.getOrderById(id),
    enabled: !!id, // Chỉ chạy khi có id
    staleTime: 2 * 60 * 1000, // 2 phút
  });
};

// Hook để cập nhật order
export const useUpdateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: { id: string; request: UpdateOrderRequest }) => 
      orderApi.updateOrder(id, request),
    onSuccess: (data, variables) => {
      // Invalidate orders list và order cụ thể
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders", variables.id] });
      
      // Cập nhật cache với dữ liệu mới
      queryClient.setQueryData(["orders", variables.id], data);
    },
    onError: (error) => {
      console.error("Lỗi khi cập nhật order:", error);
    },
  });
};
