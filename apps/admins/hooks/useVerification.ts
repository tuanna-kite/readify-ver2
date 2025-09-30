import { useMutation } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import toast from 'react-hot-toast';

export function useVerification() {
  // Mutation để gửi mã OTP
  const sendOtpMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await API_CLIENT.post(ApiRoutes.verification.sendOtp, { email });
      return response.data;
    },
    onSuccess: () => {
      toast.success("Mã OTP đã được gửi đến email của bạn");
    },
    onError: () => {
      toast.error("Không thể gửi mã OTP. Vui lòng thử lại sau.");
    }
  });

  // Mutation để xác thực mã OTP
  const verifyOtpMutation = useMutation({
    mutationFn: async ({ email, otp }: { email: string; otp: string }) => {
      const response = await API_CLIENT.post(ApiRoutes.verification.verifyOtp, { email, otp });
      return response.data;
    },
    onSuccess: () => {
      toast.success("Xác thực OTP thành công");
    },
    onError: () => {
      toast.error("Mã OTP không hợp lệ hoặc đã hết hạn");
    }
  });

  return {
    sendOtpMutation,
    verifyOtpMutation,
  };
}
