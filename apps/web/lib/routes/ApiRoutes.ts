export class ApiRoutes {
  static auth = {
    signIn: "/auth/sign-in",
    signInGoogle: "/auth/firebase",
    signUp: "/auth/sign-up",
    signOut: "/auth/sign-out",
    forgotPassword: "/auth/forgot-password",
    sendEmailVerification: "/auth/send-email-verification",
    verification: "/auth/verification",
    me: "/auth/me",
    refresh: "/auth/refresh-token",
  };

  static verification = {
    sendOtp: "/verification/send-otp",
    verifyOtp: "/verification/verify-otp",
  };

  static products = {
    productsPaginate: "/products/paginate",
    products: "/products",
    recommended: "/products/recommended",
    trending: "/products/trending",
    bestSeller: "/products/best-sellers",
    newRelease: "/products/new-releases",
    popular: "/products/popular",
    exclusive: "/products/exclusive",
    flashSale: "/products/on-sale",
    checkBuyId: (slug: string) => `/products/${slug}/check-buyer`,
    favorite: "favorites",
    favoritePaginate: "/favorites/paginate",
    favoriteStatus: (productId: string) => `/favorites/${productId}/status`,
    removeFavorite: (id: string) => `/favorites/${id}`,
    read: (slug?: string) => `/products/${slug}/read`,
    productBySlug: (slug: string) => `/products/slug/${slug}`,
    productByCategory: (category: string) => `/products/by-category/${category}`,
    searchTerm: (searchTerm: string) => `/products/search/${searchTerm}`,
  };

  static reviews = {
    reviews: "/reviews",
    reviewsPaginate: "/reviews/paginate",
    reviewById: (id?: string) => `/reviews/aggregate/${id}`,
  };

  static author = {
    authors: "/authors",
    authorsPaginate: "/authors/paginate",
  };

  static categories = {
    categories: "/categories",
    categoriesPaginate: "/categories/paginate",
    detail: (slug: string) => `/categories/${slug}`,
  };

  static cart = {
    cart: "/carts",
    cartById: (id?: string) => `/carts/${id}`,
  };

  static payment = {
    payment: "/payments",
    paymentById: (id?: string) => `/payments/${id}`,
    paymentPaginate: "/payments/paginate",
    promotions: "/promotions",
  };

  static orders = {
    orders: "/orders",
    ordersPaginate: "/orders/paginate",
    ordersItemsPaginate: "/order-items/paginate",
    orderById: (id?: string) => `/orders/${id}`,
  };

  static read = {
    read: "/read-progresses",
    readPagination: "/read-progresses/paginate",
    readById: (id?: string) => `/read-progresses/${id}`,
  };

  static users = {
    users: "/users",
    usersPaginate: "/users/paginate",
    userById: (id?: string) => `/users/${id}`,
    userMe: "/users/me",
    changePassword: "/users/change-password",
    changeAvatar: "/users/me/avatar",
  };

  // Dynamic routes using methods
}
