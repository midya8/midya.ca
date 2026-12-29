import { zipcrateRoutes } from "../data/zipcrate";
import { renderMarkdown } from "./markdown";

const relatedByPath: Record<string, { href: string; label: string }[]> = {
  [zipcrateRoutes.docs]: [
    { href: zipcrateRoutes.support, label: "Support" },
    { href: zipcrateRoutes.privacy, label: "Privacy Policy" },
    { href: zipcrateRoutes.security, label: "Security Policy" },
  ],
  [zipcrateRoutes.privacy]: [
    { href: zipcrateRoutes.security, label: "Security Policy" },
    { href: zipcrateRoutes.docs, label: "Documentation" },
    { href: zipcrateRoutes.support, label: "Support" },
  ],
  [zipcrateRoutes.eula]: [
    { href: zipcrateRoutes.privacy, label: "Privacy Policy" },
    { href: zipcrateRoutes.docs, label: "Documentation" },
    { href: zipcrateRoutes.support, label: "Support" },
  ],
  [zipcrateRoutes.support]: [
    { href: zipcrateRoutes.docs, label: "Documentation" },
    { href: zipcrateRoutes.security, label: "Security Policy" },
    { href: zipcrateRoutes.privacy, label: "Privacy Policy" },
  ],
  [zipcrateRoutes.security]: [
    { href: zipcrateRoutes.privacy, label: "Privacy Policy" },
    { href: zipcrateRoutes.support, label: "Support" },
    { href: zipcrateRoutes.docs, label: "Documentation" },
  ],
};

export function DocPage({ path, markdown }: { path: string; markdown: string }) {
  const html = renderMarkdown(markdown);
  const related = relatedByPath[path] ?? [];

  return (
    <article className="zc-doc">
      <div
        className="zc-prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <nav className="zc-doc-nav" aria-label="Related ZipCrate pages">
        <a href={zipcrateRoutes.hub}>ZipCrate overview</a>
        {related.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </article>
  );
}
