import {
  securityPolicy,
  supportPolicy,
  zipcrate,
  zipcrateRoutes,
  type PolicyDocument,
} from "../data/zipcrate";
import { PolicyBody } from "./PolicyBody";
import { ZipCrateLayout } from "./ZipCrateLayout";
import { normalizePath } from "./paths";
import "./zipcrate.css";

function HubPage() {
  return (
    <ZipCrateLayout
      path={zipcrateRoutes.hub}
      title={`${zipcrate.name} | ${zipcrate.provider}`}
      description={zipcrate.description}
    >
      <article className="zipcrate-hero glass-panel">
        <p className="zipcrate-kicker">{zipcrate.provider}</p>
        <h1>{zipcrate.name}</h1>
        <p className="zipcrate-lede">{zipcrate.description}</p>
        <p className="zipcrate-contact">
          Support:{" "}
          <a href={`mailto:${zipcrate.supportEmail}`}>{zipcrate.supportEmail}</a>
        </p>
        <div className="zipcrate-actions">
          <a className="button button--primary" href={zipcrateRoutes.support}>
            Support Policy
          </a>
          <a className="button button--ghost" href={zipcrateRoutes.security}>
            Security Policy
          </a>
        </div>
      </article>
    </ZipCrateLayout>
  );
}

function PolicyPage({ policy }: { policy: PolicyDocument }) {
  return (
    <ZipCrateLayout
      path={policy.path}
      title={policy.title}
      description={policy.description}
    >
      <article className="zipcrate-article glass-panel">
        <p className="zipcrate-kicker">{zipcrate.provider}</p>
        <h1>{policy.title}</h1>
        <p className="zipcrate-effective">
          Effective date: {zipcrate.effectiveDate}
        </p>
        <PolicyBody blocks={policy.blocks} />
        <nav className="zipcrate-article-nav" aria-label="Related ZipCrate pages">
          <a href={zipcrateRoutes.hub}>ZipCrate overview</a>
          {policy.path === zipcrateRoutes.support ? (
            <a href={zipcrateRoutes.security}>Security Policy</a>
          ) : (
            <a href={zipcrateRoutes.support}>Support Policy</a>
          )}
          <a href="/">midya.ca</a>
        </nav>
      </article>
    </ZipCrateLayout>
  );
}

function NotFoundPage({ path }: { path: string }) {
  return (
    <ZipCrateLayout
      path={path}
      title={`Page not found | ${zipcrate.name}`}
      description="This ZipCrate page does not exist."
    >
      <article className="zipcrate-hero glass-panel">
        <p className="zipcrate-kicker">{zipcrate.name}</p>
        <h1>Page not found</h1>
        <p className="zipcrate-lede">
          That ZipCrate address is not a published page. Use the links below for
          the overview, support policy, or security policy.
        </p>
        <div className="zipcrate-actions">
          <a className="button button--primary" href={zipcrateRoutes.hub}>
            ZipCrate overview
          </a>
          <a className="button button--ghost" href="/">
            midya.ca
          </a>
        </div>
      </article>
    </ZipCrateLayout>
  );
}

export function ZipCrateApp({ path }: { path: string }) {
  const current = normalizePath(path);

  if (current === zipcrateRoutes.hub) return <HubPage />;
  if (current === zipcrateRoutes.support) {
    return <PolicyPage policy={supportPolicy} />;
  }
  if (current === zipcrateRoutes.security) {
    return <PolicyPage policy={securityPolicy} />;
  }
  return <NotFoundPage path={current} />;
}
