import { getZipCratePage, zipcrate, zipcrateRoutes } from "../data/zipcrate";
import docsMarkdown from "../content/zipcrate/docs.md?raw";
import eulaMarkdown from "../content/zipcrate/eula.md?raw";
import privacyMarkdown from "../content/zipcrate/privacy.md?raw";
import securityMarkdown from "../content/zipcrate/security.md?raw";
import supportMarkdown from "../content/zipcrate/support.md?raw";
import { DocPage } from "./DocPage";
import { LandingPage } from "./LandingPage";
import { normalizePath } from "./paths";
import { ZipCrateLayout } from "./ZipCrateLayout";
import "./zipcrate.css";

const documents: Record<string, string> = {
  [zipcrateRoutes.docs]: docsMarkdown,
  [zipcrateRoutes.privacy]: privacyMarkdown,
  [zipcrateRoutes.eula]: eulaMarkdown,
  [zipcrateRoutes.support]: supportMarkdown,
  [zipcrateRoutes.security]: securityMarkdown,
};

function NotFoundPage({ path }: { path: string }) {
  return (
    <ZipCrateLayout
      path={path}
      title={`Page not found | ${zipcrate.name}`}
      description="This ZipCrate page does not exist."
    >
      <article className="zc-doc">
        <h1>Page not found</h1>
        <p>
          That ZipCrate address is not a published page. Use the links below for
          the overview, documentation, support, or security pages.
        </p>
        <div className="zc-actions">
          <a className="zc-button zc-button--primary" href={zipcrateRoutes.hub}>
            ZipCrate overview
          </a>
          <a className="zc-button zc-button--ghost" href={zipcrateRoutes.docs}>
            Documentation
          </a>
        </div>
      </article>
    </ZipCrateLayout>
  );
}

export function ZipCrateApp({ path }: { path: string }) {
  const current = normalizePath(path);
  const page = getZipCratePage(current);

  if (current === zipcrateRoutes.hub && page) {
    return (
      <ZipCrateLayout
        path={page.path}
        title={page.title}
        description={page.description}
      >
        <LandingPage />
      </ZipCrateLayout>
    );
  }

  const markdown = documents[current];
  if (page && markdown) {
    return (
      <ZipCrateLayout
        path={page.path}
        title={page.title}
        description={page.description}
      >
        <DocPage path={page.path} markdown={markdown} />
      </ZipCrateLayout>
    );
  }

  return <NotFoundPage path={current} />;
}
