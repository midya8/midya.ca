import { useEffect, type ReactNode } from "react";
import { zipcrate, zipcrateRoutes } from "../data/zipcrate";
import { normalizePath } from "./paths";

const navLinks = [
  { href: zipcrateRoutes.hub, label: "Overview" },
  { href: zipcrateRoutes.support, label: "Support" },
  { href: zipcrateRoutes.security, label: "Security" },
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

  useEffect(() => {
    document.title = title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) descriptionTag.setAttribute("content", description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", `https://midya.ca${current === "/" ? "/" : current}`);
    }
  }, [current, description, title]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="zipcrate-backdrop" aria-hidden="true" />
      <div className="space-scrim" aria-hidden="true" />
      <div className="space-noise" aria-hidden="true" />

      <header className="site-header zipcrate-header">
        <a className="brand" href="/" aria-label="Midya Rahmani, home">
          <span className="brand__text">Midya</span>
        </a>
        <nav className="site-nav zipcrate-nav" aria-label="ZipCrate pages">
          {navLinks.map(({ href, label }) => {
            const active = current === href;
            return (
              <a
                key={href}
                href={href}
                className={active ? "is-active" : ""}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </a>
            );
          })}
          <a href="/">midya.ca</a>
        </nav>
      </header>

      <main id="main" className="zipcrate-main">
        {children}
      </main>

      <footer className="zipcrate-footer">
        <p>
          {zipcrate.name} is provided by {zipcrate.provider}
        </p>
        <p>
          <a href={`mailto:${zipcrate.supportEmail}`}>{zipcrate.supportEmail}</a>
        </p>
        <nav aria-label="ZipCrate footer">
          <a href={zipcrateRoutes.hub}>Overview</a>
          <a href={zipcrateRoutes.support}>Support Policy</a>
          <a href={zipcrateRoutes.security}>Security Policy</a>
          <a href="/">Back to midya.ca</a>
        </nav>
      </footer>
    </>
  );
}
