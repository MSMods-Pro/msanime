import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import config from "../config/config";

// Primary API base — miruro
export const API_BASE_URL = config.miruroBase;

// Generic provider API base
export const providerUrl = (provider = config.defaultProvider) =>
  config.providerBase(provider);

const fetchData = async (url) => {
  try {
    const { data } = await axios.get(url);
    // Miruro returns { success, data } — normalize to always have data field
    if (data?.success !== undefined) {
      return data; // { success, data }
    }
    return data; // legacy format
  } catch (error) {
    throw new Error(error?.response?.data?.message || error.message);
  }
};

// Hook for miruro endpoints (default)
export const useApi = (endpoint, provider = "miruro") => {
  const base =
    provider === "miruro"
      ? API_BASE_URL
      : config.providerBase(provider);
  const url = endpoint ? `${base}${endpoint}` : null;

  return useQuery({
    queryKey: [provider, endpoint],
    queryFn: () => fetchData(url),
    retry: 2,
    enabled: !!endpoint,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for raw full URL (for special endpoints)
export const useFullUrl = (url) => {
  return useQuery({
    queryKey: [url],
    queryFn: () => fetchData(url),
    retry: 2,
    enabled: !!url,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  });
};

// Infinite scroll hook
const fetchInfiniteData = async ({ queryKey, pageParam }) => {
  const [, url] = queryKey;
  try {
    const { data } = await axios.get(`${API_BASE_URL}${url}${pageParam}`);
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const useInfiniteApi = (endpoint) => {
  return useInfiniteQuery({
    queryKey: ["infinite", endpoint],
    queryFn: fetchInfiniteData,
    initialPageParam: 1,
    retry: 0,
    getNextPageParam: (lastPage) => {
      const pageInfo =
        lastPage?.data?.pageInfo || lastPage?.pageInfo;
      if (pageInfo?.hasNextPage) {
        return (pageInfo.currentPage || 1) + 1;
      }
      return undefined;
    },
  });
};

// Direct fetch helper (for components that need raw data)
export const fetchRaw = async (url) => {
  const { data } = await axios.get(url);
  return data;
};
