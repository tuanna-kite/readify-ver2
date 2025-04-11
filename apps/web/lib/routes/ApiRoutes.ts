export class ApiRoutes {
  static auth = {
    signIn: "/auth/sign-in",
    signUp: "/auth/sign-up",
    sendEmailVerification: "/auth/send-email-verification",
    verification: "/auth/verification",
    me: "/auth/me",
    refresh: "/auth/refresh-token",
  };

  static verification = {
    sendOtp: "/verification/send-otp",
    verifyOtp: "/verification/verify-otp",
  }

  static products = {
    products: "/products",
    bestSellers: "/products/best-sellers",
  }

  static author = {
    authors: "/authors",
    authorsPaginate: '/authors/paginate',
  }
  
  static categories = {
    categories: "/categories",
    categoriesPaginate: "/categories/paginate",
  }

  // Dynamic routes using methods
}
