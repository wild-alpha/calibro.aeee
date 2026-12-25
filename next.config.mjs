import { globSync } from "node:fs";

// Preserve extensionless URLs for legacy HTML links to known pages only.
const htmlRedirects = globSync("**/page.js", { cwd: "src/app" })
  .map(file => file.replaceAll("\\", "/").split("/").slice(0, -1).join("/"))
  .filter(path => path && !path.includes("[") && !path.includes("("))
  .flatMap(path => ["/index.html", ".html"].map(suffix => ({
    source: "/" + path + suffix, destination: "/" + path, permanent: true,
  })));

const rules = {
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=63072000; includeSubDomains"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    },
    {
      "source": "/(img|video)/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=2592000, stale-while-revalidate=86400"
        }
      ]
    },
    {
      "source": "/llms.txt",
      "headers": [
        {
          "key": "Content-Type",
          "value": "text/plain; charset=utf-8"
        }
      ]
    }
  ],
  "redirects": [
    {
      "source": "/products",
      "destination": "/bespoke-furniture",
      "permanent": true
    },
    {
      "source": "/products/:path*",
      "destination": "/bespoke-furniture",
      "permanent": true
    },
    {
      "source": "/our-factory",
      "destination": "/production",
      "permanent": true
    },
    {
      "source": "/services",
      "destination": "/bespoke-furniture",
      "permanent": true
    },
    {
      "source": "/projects/grand-blu-tower",
      "destination": "/projects/grand-bleu-tower-1",
      "permanent": true
    },
    {
      "source": "/projects/private-office",
      "destination": "/projects/private-office-vision-tower",
      "permanent": true
    },
    {
      "source": "/spot2.png",
      "destination": "/img/og/calibro-home.jpg",
      "permanent": true
    },
    {
      "source": "/index.html",
      "destination": "/",
      "permanent": true
    }
  ],
  "rewrites": [
    {
      "source": "/projects/emerald-hills",
      "destination": "/api/gone"
    }
  ]
};

export default {
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  experimental: { cpus: 3 },
  trailingSlash: false,
  async redirects() { return [...rules.redirects, ...htmlRedirects]; },
  async rewrites() { return rules.rewrites; },
  async headers() { return rules.headers; },
  devIndicators: false,
};
