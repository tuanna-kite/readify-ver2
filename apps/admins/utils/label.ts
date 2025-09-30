import { ELabel } from "@/lib/apis/interfaces";

export const getLabelStyle = (label: ELabel): string => {
  switch (label) {
    case ELabel.bestSeller:
      return "bg-green-600";
    case ELabel.hot:
      return "bg-orange-600";
    case ELabel.sales:
      return "bg-red-600";
    case ELabel.recommended:
      return "bg-orange-600";
    case ELabel.popular:
      return "bg-orange-600";
    case ELabel.new:
      return "bg-yellow-500";
    default:
      return "bg-orange-600";
  }
};