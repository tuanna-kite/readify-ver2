export interface ISignUpData {
  email: string
  password: string
  passwordConfirmation: string
  firstName: string
  lastName: string
}

export interface ISignUpResponse {
  firstName: string
  lastName: string
  email: string
  password: string
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  emailVerified: boolean
  role: string
}

export interface IDataWithPagination<T> {
  meta: IPaginationMeta;
  items: T;
}

export interface IPaginationMeta {
  limit: number
  total: number
  page: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface IRequestParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'DESC' | 'ASC';
  search?: string;
  slug?: string;
}

export enum ELabel {
  new = 'new',
  bestSeller = 'best_seller',
  trending = 'trending',
  hot = 'hot',
  exclusive = 'exclusive',
  popular = 'popular',
  recommended = 'recommended',
  sales = 'sales',
}

