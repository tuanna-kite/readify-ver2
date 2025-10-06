// Backend configuration
export const BACKEND_CONFIG = {
  BASE_URL: process.env.NEST_API_BASE_URL || "https://apireadify.nguyenmanh.io.vn",
  TIMEOUT: 30000,
} as const;
