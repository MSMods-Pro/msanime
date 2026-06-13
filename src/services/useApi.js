import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { fetchApi, API_BASE } from "./api";

// Hook for miruro endpoint string like "/home", "/trending" etc
export const useApi = (endpoint) => {
  return useQuery({
    queryKey: ["miruro", endpoint],
    queryFn: () => fetchApi(endpoint),
    retry: 1,
    enabled: !!endpoint,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  });
};

// Hook for full URL
export const useFullUrl = (url) => {
  return useQuery({
    queryKey: ["fullurl", url],
    queryFn: () => fetchApi(url),
    retry: 1,
    enabled: !!url,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  });
};

// Infinite scroll
export const useInfiniteApi = (endpoint) => {
  return useInfiniteQuery({
    queryKey: ["infinite", endpoint],
    queryFn: async ({ pageParam = 1 }) => {
      return fetchApi(`${endpoint}?page=${pageParam}&perPage=24`);
    },
    initialPageParam: 1,
    retry: 0,
    getNextPageParam: (lastPage) => {
      const pi = lastPage?.pageInfo;
      if (pi?.hasNextPage) return (pi.currentPage || 1) + 1;
      return undefined;
    },
  });
};
