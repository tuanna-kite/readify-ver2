export class ApiRoutes {
  static auth = {
    signIn: "/auth/sign-in",
    signUp: "/auth/sign-up",
    sendEmailVerification: "/auth/send-email-verification",
    verification: "/auth/verification",
    me: "/auth/me",
    refresh: "/auth/refresh-token",
  };

  static products = {
    products: "/products",
    bestSellers: "/products/best-sellers",
  }

  // Dynamic routes using methods
}
