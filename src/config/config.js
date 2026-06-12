const config = {
  // Base API URL
  apiBase: import.meta.env.VITE_APP_API_BASE || "https://hanimerebuild.vercel.app",
  
  // Provider configs
  defaultProvider: import.meta.env.VITE_APP_DEFAULT_PROVIDER || "miruro",
  providers: ["anikai", "anikoto", "miruro"],
  
  // Miruro endpoints (primary)
  miruroBase: `${import.meta.env.VITE_APP_API_BASE || "https://hanimerebuild.vercel.app"}/api/v2/miruro`,
  
  // Generic provider base (for anikoto/anikai)
  providerBase: (provider) =>
    `${import.meta.env.VITE_APP_API_BASE || "https://hanimerebuild.vercel.app"}/api/v2/${provider}`,
  
  proxyUrl: import.meta.env.VITE_APP_PROXYURL || "https://m3u8proxy-server.vercel.app/",
  
  siteName: "MSAnime",
  siteDescription: "MSAnime - Watch Anime Online Free in HD Quality",
};

export default config;
