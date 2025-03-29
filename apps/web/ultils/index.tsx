export const isMobile = () => {
  return typeof window !== "undefined" && window.innerWidth <= 425;
};

export const isTablet = () => {
  return typeof window !== "undefined" && window.innerWidth >=768 && window.innerWidth < 1024;
}

export const isLaptop = () => {
  return typeof window !== "undefined" && window.innerWidth >= 1024;
}