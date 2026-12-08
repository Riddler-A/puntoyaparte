import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // webinar.punto-y-aparte.com muestra la landing del webinar en su página principal.
  // El resto de rutas (herramientas, aviso de privacidad) se sirven igual en el subdominio.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "webinar.punto-y-aparte.com" }],
          destination: "/webinar",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
