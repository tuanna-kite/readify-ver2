import { useQuery } from '@tanstack/react-query';

interface Province {
  id: string;
  name: string;
  type: number;
  typeText: string;
  slug: string;
}

interface ProvinceResponse {
  total: number;
  data: Province[];
  code: string;
  message: string | null;
}

export const useProvinces = (query: string = '') => {
  return useQuery<ProvinceResponse>({
    queryKey: ['provinces', query],
    queryFn: async () => {
      const response = await fetch(
        `https://open.oapi.vn/location/provinces?page=0&size=100&query=${query}`
      );
      if (!response.ok) {
        throw new Error('Không thể lấy danh sách tỉnh thành');
      }
      return response.json();
    },
  });
}; 