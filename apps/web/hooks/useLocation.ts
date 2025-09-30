import { useQuery } from '@tanstack/react-query';

interface Location {
  id: string;
  name: string;
  type: number;
  typeText: string;
  slug: string;
}

interface LocationResponse {
  total: number;
  data: Location[];
  code: string;
  message: string | null;
}

export const useProvinces = (query: string = '') => {
  return useQuery<LocationResponse>({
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

export const useDistricts = (provinceId: string, query: string = '') => {
  return useQuery<LocationResponse>({
    queryKey: ['districts', provinceId, query],
    queryFn: async () => {
      const response = await fetch(
        `https://open.oapi.vn/location/districts/${provinceId}?page=0&size=100&query=${query}`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch districts');
      }
      return response.json();
    },
    enabled: !!provinceId,
  });
};

export const useWards = (districtId: string, query: string = '') => {
  return useQuery<LocationResponse>({
    queryKey: ['wards', districtId, query],
    queryFn: async () => {
      const response = await fetch(
        `https://open.oapi.vn/location/wards/${districtId}?page=0&size=100`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch districts');
      }
      return response.json();
    },
    enabled: !!districtId,
  });
};