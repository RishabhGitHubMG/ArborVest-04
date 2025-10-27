// https://www.builder.io/c/docs/using-your-api-key
export const environment = {
  production: false,
  builderApiKey: "4d242528ad85478bb9fe1f1963e1cde3",

  // Application Configuration
  appName: "ArborVest",
  appVersion: "1.0.0",
  appUrl: "http://localhost:4200",

  // API Configuration
  apiUrl: "http://localhost:3000/api",
  apiTimeout: 30000,

  // Feature Flags
  features: {
    analytics: true,
    errorTracking: true,
    performanceMonitoring: true,
    socialSharing: true,
    darkMode: false,
    betaFeatures: false,
  },

  // SEO Configuration
  seo: {
    enableStructuredData: true,
    enableOpenGraph: true,
    enableTwitterCard: true,
    siteName: "ArborVest",
    locale: "en_US",
  },

  // Analytics Configuration
  analytics: {
    enabled: true,
    trackingId: "UA-XXXXXXXXX-X",
    sampleRate: 100,
    sendDebugInfo: true,
  },

  // Performance Configuration
  performance: {
    enableLazyLoading: true,
    enableCodeSplitting: true,
    enableServiceWorker: false,
    cacheStrategy: "network-first",
    imageLazyLoadingEnabled: true,
  },

  // Security Configuration
  security: {
    enableCSP: true,
    enableHTTPS: false,
    enableSRI: false,
    apiKeyHeader: "X-API-Key",
  },

  // Logging Configuration
  logging: {
    level: "debug",
    enableConsoleLogging: true,
    enableRemoteLogging: false,
    remoteLoggingUrl: "",
  },

  // Cache Configuration
  cache: {
    ttl: 3600000, // 1 hour
    maxSize: 50, // MB
    enableLocalStorage: true,
  },
};
