import { useMutation, useQuery, UseQueryOptions } from "@tanstack/react-query";
import API_CLIENT from "@/lib/apis/api-client";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import toast from "react-hot-toast";
import { IDataWithPagination, IRequestParams } from "@/lib/apis/interfaces";
import { AUTHOR_QUERY_KEY } from "@/lib/apis/utils/query-key";

export interface IAuthor {
  id?: string;
  name: string;
  slug: string;
  introduction: string;
  email: string;
  facebookProfile: string;
  youtubeProfile: string;
  image?: string;
  description: string;
}

export function useAuthors() {
  const getAuthors = (
    params: IRequestParams,
    options?: Omit<
      UseQueryOptions<IDataWithPagination<IAuthor[]>, Error>,
      "queryKey" | "queryFn"
    >,
  ) =>
    useQuery({
      queryKey: [AUTHOR_QUERY_KEY.authors, params],
      queryFn: async () => {
        const response = await API_CLIENT.get<IDataWithPagination<IAuthor[]>>(
          ApiRoutes.author.authorsPaginate,
          {
            params: params,
          },
        );
        return response.data;
      },
      ...options,
    });

  const createAuthor = useMutation({
    mutationFn: async (data: Partial<IAuthor>) => {
      const response = await API_CLIENT.post<IAuthor>(
        ApiRoutes.author.authors,
        data,
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Tác giả đã được tạo thành công");
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi tạo tác giả");
      console.error("Error creating author:", error);
    },
  });

  const updateAuthor = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<IAuthor>;
    }) => {
      const response = await API_CLIENT.patch<IAuthor>(
        `${ApiRoutes.author.authors}/${id}`,
        data,
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Tác giả đã được cập nhật thành công");
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi cập nhật tác giả");
      console.error("Error updating author:", error);
    },
  });

  const deleteAuthor = useMutation({
    mutationFn: async (id: string) => {
      await API_CLIENT.delete(`${ApiRoutes.author.authors}/${id}`);
    },
    onSuccess: () => {
      toast.success("Tác giả đã được xóa thành công");
    },
    onError: (error) => {
      toast.error("Có lỗi xảy ra khi xóa tác giả");
      console.error("Error deleting author:", error);
    },
  });

  return {
    getAuthors,
    createAuthor,
    updateAuthor,
    deleteAuthor,
  };
}
