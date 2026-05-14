/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === "development";

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "storage.zmidevelopment.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://code.responsivevoice.org`,
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https://storage.zmidevelopment.com https://picsum.photos https://apdesimerahputih.or.id https://api-backend.zmidevelopment.com https://*.tile.openstreetmap.org https://unpkg.com",
              "font-src 'self' data:",
              `connect-src 'self' https://api-backend.zmidevelopment.com https://*.tile.openstreetmap.org${isDev ? " http://localhost:3000" : ""}`,
              "media-src 'self' https://storage.zmidevelopment.com",
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
