export class Routes {
  static home = "/";
  static login = "/auth/login";
  static about = "/about";
  static store = "/store";
  static flashSale = "/flash-sale";
  static cart = "/cart";
  static checkout = "/checkout";
  static dashboard = "/dashboard";
  static orders = "/dashboard/orders";
  static detail = "/detail";
  static profile = "/profile";
  static readBook = "/read-book";
  // Dynamic routes using methods
  static detailSlug(slug: string): string {
    return `/detail/${slug}`;
  }

  static listByCategory(category: string): string {
    return `/list?category=${category}`;
  }

  static category(slug: string): string {
    return `/categories/${slug}`;
  }

  static userProfile(userId: string): string {
    return `/users/${userId}`;
  }
}
