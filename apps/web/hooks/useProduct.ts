import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import {
  ELabel,
  IDataWithPagination,
  IRequestParams,
} from "@/lib/apis/interfaces";
import { PRODUCT_QUERY_KEY } from "@/lib/apis/utils/query-key";
import { IAuthor } from "@/hooks/useAuthors";
import { IOrderResponse } from "@/hooks/useOrders";
import { IFavorites } from "@/hooks/useReadProgress";

export interface ISeries {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  name: string;
  slug: string;
  description: any;
}

export interface IBook {
  file: string;
}

export interface IProduct {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  slug: string;
  name: string;
  thumbnail: string;
  summary: string;
  description: string;
  price: number;
  originalPrice: number;
  year: number;
  label: ELabel;
  seriesId: string;
  authorId: string;
  categories: any[];
  author: IAuthor;
  tags: any[];
  series: ISeries;
}

export interface ExtentProduct extends IProduct {
  product: IProduct;
}

export interface IRequestProduct extends IRequestParams {
  label?: ELabel;
  search?: string;
  categoryId?: string;
  seriesId?: string;
}

export function useProducts() {
  const queryClient = useQueryClient();

  const getByCategory = (categoryId: string) =>
    useQuery({
      queryKey: [`category-${categoryId}`],
      queryFn: async () => {
        const response = await API_CLIENT.get<IProduct[]>(
          ApiRoutes.products.productByCategory(categoryId),
        );
        return response.data ?? [];
      },
    });

  const getAllProducts = (
    params: Partial<IRequestProduct>,
    options?: Omit<UseQueryOptions<IProduct[], Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.products, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IProduct[]>(
          ApiRoutes.products.products,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getProducts = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.products, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IProduct[]>>(
          ApiRoutes.products.productsPaginate,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getTrending = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.trending, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IProduct[]>>(
          ApiRoutes.products.trending,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getBestSeller = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.bestSeller, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IProduct[]>>(
          ApiRoutes.products.bestSeller,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getNewRelease = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.newRelease, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IProduct[]>>(
          ApiRoutes.products.newRelease,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getPopular = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.popular, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IProduct[]>>(
          ApiRoutes.products.popular,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getRecommended = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.recommended, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IProduct[]>>(
          ApiRoutes.products.recommended,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getExclusive = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.exclusive, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IProduct[]>>(
          ApiRoutes.products.exclusive,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const getProductBySlug = (
    slug: string,
    options?: Omit<UseQueryOptions<IProduct, Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.products, slug],
      queryFn: async () => {
        const response = await API_CLIENT.get<IProduct>(
          ApiRoutes.products.productBySlug(slug),
        );
        return response.data;
      },
      ...options,
    });

  const searchProduct = (
    searchTerm?: string,
    options?: Omit<
      UseQueryOptions<IProduct[] | null, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.products, searchTerm],
      queryFn: async () => {
        if (!searchTerm) return null;
        const response = await API_CLIENT.get<IProduct[]>(
          ApiRoutes.products.searchTerm(searchTerm),
        );
        return response.data;
      },
      ...options,
    });

  const readProduct = (
    id?: string,
    options?: Omit<UseQueryOptions<IBook, Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.products, id],
      queryFn: async () => {
        const response = await API_CLIENT.get<IBook>(
          ApiRoutes.products.read(id),
        );
        return response.data;
      },
      ...options,
    });

  const getFlashSale = (
    options?: Omit<UseQueryOptions<IProduct[], Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.flashSale],
      queryFn: async () => {
        const response = await API_CLIENT.get<IProduct[]>(
          ApiRoutes.products.flashSale,
        );
        return response.data;
      },
      ...options,
    });

  const getCheckBuy = (
    id?: string,
    options?: Omit<UseQueryOptions<boolean, Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.flashSale],
      queryFn: async () => {
        const response = await API_CLIENT.get<boolean>(
          ApiRoutes.products.checkBuyId(id as any),
        );
        return response.data;
      },
      ...options,
    });

  const favoriteMutation = () => {
    return useMutation<IOrderResponse, Error, Partial<IFavorites>>({
      mutationFn: async (data) => {
        const response = await API_CLIENT.post<IOrderResponse>(
          ApiRoutes.products.favorite,
          data,
        );
        return response.data;
      },
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: [PRODUCT_QUERY_KEY.favorite],
        }),
    });
  };

  const removeFavorite = () => {
    return useMutation<void, Error, { id: string }>({
      mutationFn: async ({ id }) => {
        const response = await API_CLIENT.delete(
          ApiRoutes.products.removeFavorite(id),
        );
        return response.data;
      },
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: [PRODUCT_QUERY_KEY.favorite],
        }),
    });
  };

  const getFavoriteStatus = (params: {
    productId: string;
    authenticated: boolean;
  }) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.favorite, params.productId],
      queryFn: async () => {
        if (!params.authenticated) return null;

        const response = await API_CLIENT.get<{ id: string }>(
          ApiRoutes.products.favoriteStatus(params.productId),
          {
            params,
          },
        );
        return response.data;
      },
      // ...options,
    });

  const getFavorite = (
    params: IRequestProduct,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<ExtentProduct[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [PRODUCT_QUERY_KEY.flashSale],
      queryFn: async () => {
        const response = await API_CLIENT.get<
          IDataWithPagination<ExtentProduct[]>
        >(ApiRoutes.products.favoritePaginate, {
          params: params,
        });
        return response.data;
      },
      ...options,
    });

  return {
    getByCategory,
    getProducts,
    getRecommended,
    getTrending,
    getBestSeller,
    getNewRelease,
    getPopular,
    getExclusive,
    getProductBySlug,
    getAllProducts,
    getFlashSale,
    searchProduct,
    readProduct,
    getFavorite,
    favoriteMutation,
    getFavoriteStatus,
    getCheckBuy,
    removeFavorite,
  };
}
