import type { NextConfig } from "next";
import path from "path";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Enable standalone output for Docker
  output: "standalone",
  // Allow isolated local previews without replacing .next used by existing servers.
  distDir: process.env.NEXT_DIST_DIR || ".next",

  // Ignore ESLint during builds for robust container compilation
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Webpack configuration to help resolve modules in Docker
  webpack: (config) => {
    config.resolve.modules = [
      path.resolve(__dirname, "node_modules"),
      "node_modules",
    ];
    return config;
  },

  // Security & performance headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // ── Content Security Policy ──────────────────────────────────────
          // unsafe-eval is required by Three.js / React Three Fiber for GLSL
          // shader compilation. Restrict all other sources strictly.
          {
            key: "Content-Security-Policy",
            value: [
              `default-src 'self'`,
              // Scripts: self + inline (Next.js) + unsafe-eval (Three.js/WebGL) + Google reCAPTCHA
              `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/`,
              // Styles: self + inline (Tailwind / CSS-in-JS)
              `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
              // Fonts
              `font-src 'self' https://fonts.gstatic.com`,
              // Images: self, data URIs, blob (Next.js image opt), and approved image CDNs
              `img-src 'self' data: blob: https://*.unsplash.com https://*.s3.amazonaws.com https://api.dicebear.com https://cdn-icons-png.flaticon.com https://nhakhoaquoctesg.vn`,
              // API connections: self + Neura AI WebSocket + Google reCAPTCHA
              `connect-src 'self' https://neurosus.com wss://neurosus.com https://www.google.com`,
              // Media is served by the site itself.
              `media-src 'self'`,
              // Workers: self + blob (Next.js)
              `worker-src 'self' blob:`,
              // Frames: Google Maps + Google reCAPTCHA
              `frame-src 'self' https://maps.google.com https://www.google.com https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/`,
              // Objects: none
              `object-src 'none'`,
            ]
              .filter(Boolean)
              .join("; "),
          },
          // ── Other security headers ────────────────────────────────────────
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
      },
      // Unsplash images (for placeholder/demo images)
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      // S3 and other cloud storage
      {
        protocol: "https",
        hostname: "*.s3.amazonaws.com",
      },
      // Dicebear avatars
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
      // Flaticon images
      {
        protocol: "https",
        hostname: "cdn-icons-png.flaticon.com",
      },
      // Legacy icon from external domain (referenced in nav CMS data)
      {
        protocol: "https",
        hostname: "nhakhoaquoctesg.vn",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
