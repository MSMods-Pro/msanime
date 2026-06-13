const API_BASE = "https://hanimerebuild.vercel.app/api/v2/miruro";

const config = {
  apiBase: "https://hanimerebuild.vercel.app",
  miruroBase: API_BASE,
  defaultProvider: "miruro",
  providers: ["anikai", "anikoto", "miruro"],

  // CORS proxies - used in api.js
  proxies: [
    "",
    "https://corsproxy.io/?url=",
    "https://api.allorigins.win/raw?url=",
    "https://api.codetabs.com/v1/proxy?quest=",
  ],

  // M3U8 proxy for video streams
  m3u8Proxy: "https://m3u8proxy-rho-nine.vercel.app/m3u8-proxy?url=",
  proxyUrl: "https://m3u8proxy-server.vercel.app/",

  siteName: "MSAnime",
  siteDescription: "MSAnime - Watch Anime Online Free in HD Quality",
};

export default config;
