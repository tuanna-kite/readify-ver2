import { useMutation, useQuery, UseQueryOptions } from '@tanstack/react-query';
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { REVIEW_QUERY_KEY } from "@/lib/apis/utils/query-key";
import { IDataWithPagination, IRequestParams } from '@/lib/apis/interfaces';
import { IOrderResponse } from '@/hooks/useOrders';
import { IReadData } from '@/hooks/useReadProgress';
import { IUser } from '@/context/AuthProvider';

export interface IReview {
  "1": number;
  "2": number;
  "3": number;
  "4": number;
  "5": number;
  total: number;
  average: number;
}

export interface IFeedback {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  userId: string
  type: string
  referenceId: string
  rating: number
  content: string
  user: IUser
}

export interface IReviewData {
  referenceId: string
  type: string
  rating: number
  content: string
}

export interface IRequestReview  extends IRequestParams {
  userId?: string;
  referenceId?: string
}

export function useReview() {
  const getReviewById = (
    productId?: string,
    options?: Omit<UseQueryOptions<IReview, Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery({
      queryKey: [REVIEW_QUERY_KEY.reviews, productId],
      queryFn: async () => {
        const response = await API_CLIENT.get<IReview>(
          ApiRoutes.reviews.reviewById(productId),
        );
        return response.data;
      },
      ...options,
    });

  const getFeedback = (
    params?: IRequestReview,
    options?: Omit<UseQueryOptions<IDataWithPagination<IFeedback[]>, Error>, "queryKey" | "queryFn">,
  ) =>
    useQuery({
      queryKey: [REVIEW_QUERY_KEY.reviews, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IFeedback[]>>(
          ApiRoutes.reviews.reviewsPaginate, {
            params
          }
        );
        return response.data;
      },
      ...options,
    });

  const updateReviewMutation = useMutation<IFeedback, Error, IReviewData>({
    mutationFn: async (data) => {
      const response = await API_CLIENT.post<IFeedback>(
        ApiRoutes.reviews.reviews,
        data,
      );
      return response.data;
    },
    onSuccess: (res) => {
    }
  });


  return {
    getFeedback,
    getReviewById,
    updateReviewMutation
  };
}
