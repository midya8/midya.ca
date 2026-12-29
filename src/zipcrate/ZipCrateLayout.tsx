import { useEffect, type ReactNode } from "react";
import { getZipCratePage, zipcrate, zipcrateRoutes } from "../data/zipcrate";
import { normalizePath } from "./paths";

const navLinks = [
  { href: zipcrateRoutes.hub, label: "Overview" },
  { href: zipcrateRoutes.docs, label: "Docs" },
  { href: zipcrateRoutes.support, label: "Support" },
  { href: zipcrateRoutes.security, label: "Security" },
] as const;

const footerLinks = [
  { href: zipcrateRoutes.docs, label: "Documentation" },
  { href: zipcrateRoutes.support, label: "Support" },
  { href: zipcrateRoutes.privacy, label: "Privacy Policy" },
  { href: zipcrateRoutes.security, label: "Security Policy" },
  { href: zipcrateRoutes.eula, label: "EULA" },
] as const;

type ZipCrateLayoutProps = {
  path: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function ZipCrateLayout({
  path,
  title,
  description,
  children,
}: ZipCrateLayoutProps) {
  const current = normalizePath(path);
  const page = getZipCratePage(current);

  useEffect(() => {
    document.documentElement.classList.add("zipcrate-site");
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const node = document.querySelector(selector);
      if (node) node.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", page?.canonical ?? `https://midya.ca${current}`);
    setMeta('meta[property="og:title"]', "content", page?.ogTitle ?? title);
    setMeta('meta[property="og:description"]', "content", page?.ogDescription ?? description);
    setMeta('meta[property="og:url"]', "content", page?.canonical ?? `https://midya.ca${current}`);
    setMeta('meta[name="twitter:title"]', "content", page?.ogTitle ?? title);
    setMeta('meta[name="twitter:description"]', "content", page?.ogDescription ?? description);
  }, [current, description, page, title]);

  return (
    <div className="zc-shell">
      <a className="zc-skip" href="#main">
        Skip to content
      </a>

      <header className="zc-header">
        <div className="zc-header__inner">
          <a className="zc-brand" href={zipcrateRoutes.hub}>
            <img
              src="/zipcrate/logo.png"
              alt=""
              width={36}
              height={36}
            />
            <span>
              <strong>{zipcrate.name}</strong>
              <em>by Midya Solutions</em>
            </span>
          </a>

          <nav className="zc-nav" aria-label="ZipCrate pages">
            {navLinks.map(({ href, label }) => {
              const active = current === href;
              return (
                <a
                  key={href}
                  href={href}
                  className={active ? "is-active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <a className="zc-button zc-button--primary zc-header__cta" href={zipcrate.marketplaceCtaUrl}>
            Try ZipCrate free
          </a>
        </div>
      </header>

      <main id="main" className="zc-main">
        {children}
      </main>

      <footer className="zc-footer">
        <div className="zc-footer__inner">
          <div className="zc-footer__brand">
            <img src="/zipcrate/logo.png" alt="" width={32} height={32} />
            <div>
              <p>
                {zipcrate.name} is provided by {zipcrate.provider}
              </p>
              <p>
                <a href={`mailto:${zipcrate.supportEmail}`}>{zipcrate.supportEmail}</a>
              </p>
            </div>
          </div>
          <nav aria-label="ZipCrate footer">
            {footerLinks.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <p className="zc-footer__legal">
            Jira and Atlassian are trademarks of Atlassian. ZipCrate for Jira is
            an independent product provided by Midya Solutions Inc.
          </p>
        </div>
      </footer>
    </div>
  );
}
