export const isMobile = () => {
  return typeof window !== "undefined" && window.innerWidth <= 768;
};

export const isTablet = () => {
  return typeof window !== "undefined" && window.innerWidth >=768 && window.innerWidth < 1024;
}

export const isLaptop = () => {
  return typeof window !== "undefined" && window.innerWidth >= 1024;
}

export function formatCurrency(amount?: number): string {
  return amount ? amount?.toLocaleString('de-DE') : '0';
}