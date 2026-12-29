import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const zipcrateDevPages = [
  {
    path: "/zipcrate",
    title: "ZipCrate for Jira: Export Jira Projects and Attachments",
    description:
      "Export Jira projects or JQL searches to ZIP with attachments, comments and history. Read exports offline in HTML, CSV and JSON. Free for up to 10 users.",
    canonical: "https://midya.ca/zipcrate",
    ogTitle: "ZipCrate for Jira: Export Jira Projects and Attachments",
    ogDescription:
      "Export Jira projects or JQL searches to ZIP with attachments, comments and history. Read exports offline in HTML, CSV and JSON. Free for up to 10 users.",
    ogImage: "https://midya.ca/zipcrate/banner-new.png",
  },
  {
    path: "/zipcrate/docs",
    title: "ZipCrate for Jira: Documentation",
    description:
      "ZipCrate for Jira, provided by Midya Solutions Inc., saves Jira issues, with everything attached to them, as ZIP files on your computer.",
    canonical: "https://midya.ca/zipcrate/docs",
    ogTitle: "ZipCrate for Jira: Documentation",
    ogDescription:
      "ZipCrate for Jira, provided by Midya Solutions Inc., saves Jira issues, with everything attached to them, as ZIP files on your computer.",
    ogImage: "https://midya.ca/zipcrate/banner-new.png",
  },
  {
    path: "/zipcrate/privacy",
    title: "ZipCrate for Jira: Privacy Policy",
    description:
      'This policy explains what personal information the ZipCrate for Jira app ("ZipCrate", "the app") handles, and what we handle when you buy the app or contact us.',
    canonical: "https://midya.ca/zipcrate/privacy",
    ogTitle: "ZipCrate for Jira: Privacy Policy",
    ogDescription:
      'This policy explains what personal information the ZipCrate for Jira app ("ZipCrate", "the app") handles, and what we handle when you buy the app or contact us.',
    ogImage: "https://midya.ca/zipcrate/banner-new.png",
  },
  {
    path: "/zipcrate/eula",
    title: "ZipCrate for Jira: End User License Agreement",
    description:
      'This agreement is between Midya Solutions Inc. ("we", "us") and the organization that installs ZipCrate for Jira ("you").',
    canonical: "https://midya.ca/zipcrate/eula",
    ogTitle: "ZipCrate for Jira: End User License Agreement",
    ogDescription:
      'This agreement is between Midya Solutions Inc. ("we", "us") and the organization that installs ZipCrate for Jira ("you").',
    ogImage: "https://midya.ca/zipcrate/banner-new.png",
  },
  {
    path: "/zipcrate/support",
    title: "ZipCrate for Jira: Support Policy",
    description:
      'This policy describes how Midya Solutions Inc. supports the ZipCrate for Jira app ("ZipCrate", "the app").',
    canonical: "https://midya.ca/zipcrate/support",
    ogTitle: "ZipCrate for Jira: Support Policy",
    ogDescription:
      'This policy describes how Midya Solutions Inc. supports the ZipCrate for Jira app ("ZipCrate", "the app").',
    ogImage: "https://midya.ca/zipcrate/banner-new.png",
  },
  {
    path: "/zipcrate/security",
    title: "ZipCrate for Jira: Security Policy",
    description:
      'This policy describes the security practices for the ZipCrate for Jira app ("ZipCrate", "the app"), how to report a suspected vulnerability, and how we handle security incidents.',
    canonical: "https://midya.ca/zipcrate/security",
    ogTitle: "ZipCrate for Jira: Security Policy",
    ogDescription:
      'This policy describes the security practices for the ZipCrate for Jira app ("ZipCrate", "the app"), how to report a suspected vulnerability, and how we handle security incidents.',
    ogImage: "https://midya.ca/zipcrate/banner-new.png",
  },
] as const;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function zipcrateDevHtml(): Plugin {
  return {
    name: "zipcrate-dev-html",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const request = req as { url?: string; method?: string };
        const url = request.url?.split("?")[0] ?? "";
        const path = url.replace(/\/+$/, "") || "/";
        const page = zipcrateDevPages.find((entry) => entry.path === path);
        if (!page || request.method !== "GET") {
          next();
          return;
        }

        try {
          const html = await server.transformIndexHtml(
            url,
            `<!doctype html>
<html lang="en" class="zipcrate-site">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <link rel="canonical" href="${escapeHtml(page.canonical)}" />
    <meta property="og:title" content="${escapeHtml(page.ogTitle)}" />
    <meta property="og:description" content="${escapeHtml(page.ogDescription)}" />
    <meta property="og:url" content="${escapeHtml(page.canonical)}" />
    <meta property="og:image" content="${escapeHtml(page.ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.ogTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(page.ogDescription)}" />
    <meta name="twitter:image" content="${escapeHtml(page.ogImage)}" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,
          );
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html");
          res.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), zipcrateDevHtml()],
  appType: "spa",
  build: {
    target: "es2022",
    sourcemap: false,
    cssCodeSplit: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/three/")) return "three";
          if (
            id.includes("/node_modules/react/") ||
            id.includes("/node_modules/react-dom/") ||
            id.includes("/node_modules/motion/")
          ) {
            return "react";
          }
          return undefined;
        },
      },
    },
  },
});
