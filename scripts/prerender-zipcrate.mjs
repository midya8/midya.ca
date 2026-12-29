import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = join(root, "dist", "index.html");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Could not find ${pattern} in built index.html`);
  }
  return html.replace(pattern, replacement);
}

function applyPageHtml(template, page, body) {
  let html = template;

  html = html.replace(
    /<html lang="en" prefix="og: https:\/\/ogp.me\/ns#">/,
    '<html lang="en" prefix="og: https://ogp.me/ns#" class="zipcrate-site">',
  );
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = replaceTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
  );
  html = html.replace(
    /<meta name="author" content="Midya Rahmani" \/>/,
    '<meta name="author" content="Midya Solutions Inc." />',
  );
  html = html.replace(
    /<meta name="theme-color" content="#020309" \/>/,
    '<meta name="theme-color" content="#f3f7f4" />',
  );
  html = html.replace(
    /<meta name="color-scheme" content="dark" \/>/,
    '<meta name="color-scheme" content="light" />',
  );
  html = replaceTag(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${escapeHtml(page.canonical)}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${escapeHtml(page.canonical)}" />`,
  );
  html = html.replace(
    /<meta property="og:site_name" content="Midya Rahmani" \/>/,
    '<meta property="og:site_name" content="ZipCrate for Jira" />',
  );
  html = replaceTag(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escapeHtml(page.ogTitle)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(page.ogDescription)}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:image" content="[^"]*" \/>/,
    `<meta property="og:image" content="${escapeHtml(page.ogImage)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:secure_url" content="${escapeHtml(page.ogImage)}" />`,
  );
  html = html.replace(
    /<meta property="og:image:type" content="image\/jpeg" \/>/,
    '<meta property="og:image:type" content="image/png" />',
  );
  html = html.replace(
    /<meta property="og:image:width" content="1200" \/>/,
    '<meta property="og:image:width" content="1120" />',
  );
  html = html.replace(
    /<meta property="og:image:height" content="630" \/>/,
    '<meta property="og:image:height" content="548" />',
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:alt" content="${escapeHtml(page.ogImageAlt)}" />`,
  );
  html = replaceTag(
    html,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(page.ogTitle)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(page.ogDescription)}" />`,
  );
  html = replaceTag(
    html,
    /<meta name="twitter:image" content="[^"]*" \/>/,
    `<meta name="twitter:image" content="${escapeHtml(page.ogImage)}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(page.ogImageAlt)}" />`,
  );

  const jsonLd =
    page.path === "/zipcrate"
      ? {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "ZipCrate for Jira",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Jira Cloud",
          description: page.description,
          url: page.canonical,
          image: page.ogImage,
          author: {
            "@type": "Organization",
            name: "Midya Solutions Inc.",
            email: "support@midya.ca",
            url: "https://midya.ca/zipcrate",
          },
        }
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.title,
          description: page.description,
          url: page.canonical,
          isPartOf: {
            "@type": "WebSite",
            name: "ZipCrate for Jira",
            url: "https://midya.ca/zipcrate",
          },
        };

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n      ${JSON.stringify(jsonLd, null, 8).replaceAll("\n", "\n      ")}\n    </script>`,
  );

  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <div style="max-width:720px;margin:15vh auto;padding:24px;font-family:system-ui,sans-serif;color:#173024">
        <h1>${escapeHtml(page.title)}</h1>
        <p>${escapeHtml(page.description)}</p>
        <p><a href="mailto:support@midya.ca">support@midya.ca</a></p>
      </div>
    </noscript>`,
  );

  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  html = html.replace(
    "</head>",
    '    <link rel="icon" href="/zipcrate/logo.png" type="image/png" />\n  </head>',
  );

  return html;
}

function outputPath(routePath) {
  if (routePath === "/zipcrate") {
    return join(root, "dist", "zipcrate", "index.html");
  }
  return join(root, "dist", routePath.slice(1), "index.html");
}

const vite = await createServer({
  root,
  configFile: join(root, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { renderZipCrate, zipcratePages } = await vite.ssrLoadModule(
    "/src/zipcrate/ssr.tsx",
  );
  const template = readFileSync(distIndex, "utf8");

  for (const page of zipcratePages) {
    const body = renderZipCrate(page.path).replace(
      /<link\b[^>]*rel="preload"[^>]*>/g,
      "",
    );
    const html = applyPageHtml(template, page, body);
    const target = outputPath(page.path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, html);
    console.log(`Prerendered ${page.path} -> ${target}`);
  }
} finally {
  await vite.close();
}
