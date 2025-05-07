import { EStatus } from '@/hooks/usePayment';

export const isMobile = () => {
  return typeof window !== "undefined" && window.innerWidth <= 768;
};

export const isTablet = () => {
  return typeof window !== "undefined" && window.innerWidth >=768 && window.innerWidth < 1024;
}

export const isLaptop = () => {
  return typeof window !== "undefined" && window.innerWidth >= 1024;
}

export function formatCurrency(amount?: number | string): string {
  return amount ? amount?.toLocaleString('de-DE') : '0';
}

export function renderColorStatusPayment(status?: string) {
  switch (status) {
    case EStatus.pending:
      return "bg-[#EFB10029] text-yellow-600";
    case EStatus.success:
      return "bg-green-100 text-green-600";
    case EStatus.failed:
      return "bg-red-100 text-red-600";
    case EStatus.cancelled:
      return "bg-red-100 text-red-600";
    default:
      return "";
  }
}

export function formatStatusPayment(status?: string) {
  switch (status) {
    case EStatus.pending:
      return "Chờ thanh toán";
    case EStatus.success:
      return "Hoàn thành";
    case EStatus.failed:
      return "Thất bại";
    case EStatus.cancelled:
      return "Đã huỷ";
    default:
      return "";
  }
}