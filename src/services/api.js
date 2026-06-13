/**
 * MSAnime API Service
 * Handles CORS proxy rotation + miruro endpoint normalization
 */
import axios from "axios";

export const API_BASE = "https://hanimerebuild.vercel.app/api/v2/miruro";

// CORS proxy list — tries each in order
const PROXIES = [
  "",  // direct first
  "https://corsproxy.io/?url=",
  "https://api.allorigins.win/raw?url=",
  "https://api.codetabs.com/v1/proxy?quest=",
];

let workingProxyIndex = 0;

const buildUrl = (endpoint, proxyIdx = 0) => {
  const full = endpoint.startsWith("http") ? endpoint : `${API_BASE}${endpoint}`;
  const proxy = PROXIES[proxyIdx] || "";
  return proxy ? `${proxy}${encodeURIComponent(full)}` : full;
};

export const fetchApi = async (endpoint) => {
  let lastErr;
  for (let i = workingProxyIndex; i < PROXIES.length; i++) {
    try {
      const url = buildUrl(endpoint, i);
      const { data } = await axios.get(url, { timeout: 12000 });
      workingProxyIndex = i; // remember working proxy
      // Normalize miruro { success, data } wrapper
      if (data && data.success !== undefined) return data.data ?? data;
      return data;
    } catch (e) {
      lastErr = e;
      console.warn(`Proxy ${i} failed for ${endpoint}:`, e.message);
    }
  }
  throw lastErr || new Error("All proxies failed");
};

// Image proxy — wrap image URLs that fail CORS
export const proxyImage = (url) => {
  if (!url) return "/placeholder.jpg";
  // AniList & most CDNs are fine direct; only proxy if needed
  return url;
};
