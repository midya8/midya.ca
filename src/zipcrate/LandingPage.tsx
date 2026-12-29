import { zipcrate, zipcrateRoutes } from "../data/zipcrate";

const marketplaceCta = zipcrate.marketplaceCtaUrl;

function Shot({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <figure className="zc-shot">
      <img
        src={src}
        alt={alt}
        width={1840}
        height={900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </figure>
  );
}

export function LandingPage() {
  return (
    <>
      <section className="zc-hero">
        <div className="zc-hero__copy">
          <p className="zc-kicker">{zipcrate.provider}</p>
          <h1>ZipCrate for Jira</h1>
          <p className="zc-tagline">
            Back up or archive Jira projects and attachments to ZIP, ready to
            read offline
          </p>
          <p className="zc-lede">
            Save a whole Jira project or any JQL search to your computer, with
            every field, comment, change history entry, work log, link and
            attachment. Browse the result offline, open the CSV files in a
            spreadsheet, or keep the full JSON data.
          </p>
          <div className="zc-actions">
            <a className="zc-button zc-button--primary" href={marketplaceCta}>
              Try ZipCrate free
            </a>
            <a className="zc-button zc-button--ghost" href={zipcrateRoutes.docs}>
              Read the documentation
            </a>
          </div>
          <p className="zc-trust">
            Free for up to 10 users · Free trial available · Runs on Atlassian ·
            Built for Jira Cloud
          </p>
        </div>
        <Shot
          src="/zipcrate/highlight-2.png"
          alt="ZipCrate offline viewer listing exported Jira issues with filters and links to CSV files"
          priority
        />
      </section>

      <section className="zc-section" aria-labelledby="use-cases">
        <h2 id="use-cases">Keep your Jira work accessible when you need it</h2>
        <div className="zc-grid zc-grid--4">
          <article className="zc-card">
            <h3>Close a finished project</h3>
            <p>
              Save a readable archive before you close or clean up a project, so
              its decisions, discussions and files remain available without
              opening Jira.
            </p>
          </article>
          <article className="zc-card">
            <h3>Prepare for a move</h3>
            <p>
              Keep a copy of issues, attachments, history and project
              configuration in standard file formats before moving your work to
              another site or system.
            </p>
          </article>
          <article className="zc-card">
            <h3>Preserve records for reviews</h3>
            <p>
              Give reviewers a consistent record of the issues you selected.
              Each export includes a manifest with SHA-256 checksums, and admins
              can review who exported what.
            </p>
          </article>
          <article className="zc-card">
            <h3>Report on work outside Jira</h3>
            <p>
              Export the results of a JQL search to CSV and analyze issues,
              comments, work logs and links in Excel, Google Sheets or Numbers.
            </p>
          </article>
        </div>
      </section>

      <section className="zc-section" aria-labelledby="features">
        <h2 id="features">Everything you need for a complete Jira export</h2>

        <div className="zc-feature">
          <div>
            <h3>Choose exactly what to export</h3>
            <ul>
              <li>
                Export everything, issue data only, or attachments only.
              </li>
              <li>
                Export all issues in a project (space), or write a JQL search.
                Use <strong>Check search</strong> to see how many issues match.
              </li>
              <li>
                Limit an export to issues updated since a chosen time. After a
                complete export of a project, your next export can include only
                what changed.
              </li>
            </ul>
          </div>
          <Shot
            src="/zipcrate/highlight-1.png"
            alt="ZipCrate export options for everything, issue data only, or attachments only"
          />
        </div>

        <div className="zc-feature zc-feature--flip">
          <div>
            <h3>Handle large exports</h3>
            <ul>
              <li>
                Large exports are split into ZIP parts, with a part size between
                250 MB and 2 GB.
              </li>
              <li>
                Save each part as soon as it is ready. Parts are standard ZIP
                files.
              </li>
              <li>
                Skip attachments above a size limit. Skipped files are listed
                with links to download them from Jira.
              </li>
              <li>
                If you stop an export early, what was exported so far is saved
                and marked as incomplete.
              </li>
            </ul>
          </div>
          <Shot
            src="/zipcrate/gallery-1.png"
            alt="ZipCrate showing the progress of a large export split into ZIP parts"
          />
        </div>

        <div className="zc-feature">
          <div>
            <h3>Give admins visibility and control</h3>
            <ul>
              <li>Optionally limit exports to members of selected Jira groups.</li>
              <li>
                Set default attachment limits, ZIP part sizes, web link settings
                and history retention.
              </li>
              <li>
                Review who exported what, when, and with what result, and
                download the export history as CSV.
              </li>
            </ul>
          </div>
          <Shot
            src="/zipcrate/highlight-3.png"
            alt="ZipCrate admin settings for restricting exports and setting limits"
          />
        </div>

        <div className="zc-gallery" aria-label="More ZipCrate screenshots">
          <Shot
            src="/zipcrate/gallery-2.png"
            alt="ZipCrate showing a completed export ready to save as a ZIP file"
          />
          <Shot
            src="/zipcrate/gallery-4.png"
            alt="ZipCrate export history listing who exported what, when, and with what result"
          />
        </div>
      </section>

      <section className="zc-section" aria-labelledby="how-it-works">
        <h2 id="how-it-works">How it works</h2>
        <ol className="zc-steps">
          <li>
            <strong>Install ZipCrate.</strong> A Jira admin installs ZipCrate
            for Jira from the Atlassian Marketplace and can optionally configure
            export settings.
          </li>
          <li>
            <strong>Choose your issues.</strong> Open <strong>ZipCrate export</strong>{" "}
            from a project's sidebar, under <strong>Apps</strong>, or from
            Jira's <strong>Apps</strong> menu. Select a project or enter a JQL
            search.
          </li>
          <li>
            <strong>Start the export.</strong> Choose what to include, select{" "}
            <strong>Start export</strong>, and keep the browser tab open while
            ZipCrate builds the files.
          </li>
          <li>
            <strong>Open or analyze your archive.</strong> Extract the ZIP files
            into one folder and open <code>index.html</code> in your browser, or
            work directly with the CSV, JSON and attachment files.
          </li>
        </ol>
        <p>
          <a href={zipcrateRoutes.docs}>View setup and usage instructions</a>
        </p>
      </section>

      <section className="zc-section" aria-labelledby="formats">
        <h2 id="formats">One ZIP, several useful formats</h2>
        <div className="zc-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Format</th>
                <th>What you get</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Offline HTML viewer</td>
                <td>
                  An <code>index.html</code> page to filter and browse exported
                  issues, plus a readable HTML page for each issue
                </td>
              </tr>
              <tr>
                <td>CSV</td>
                <td>
                  Separate files for issues, comments, change history, work
                  logs, links and attachments, ready for Excel, Google Sheets
                  and Numbers
                </td>
              </tr>
              <tr>
                <td>JSON</td>
                <td>
                  A JSON file for each issue containing everything Jira returned
                  for that issue
                </td>
              </tr>
              <tr>
                <td>Attachments</td>
                <td>The issue's files, organized into a folder per issue</td>
              </tr>
              <tr>
                <td>Project configuration</td>
                <td>
                  A folder containing the project's components, versions,
                  statuses, roles and fields
                </td>
              </tr>
              <tr>
                <td>SHA-256 manifest</td>
                <td>
                  <code>manifest.json</code>, listing every file with its size,
                  checksum and ZIP part
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If anything could not be exported, ZipCrate includes an{" "}
          <code>errors.json</code> file describing it.
        </p>
        <Shot
          src="/zipcrate/gallery-3.png"
          alt="A readable HTML page of an exported Jira issue"
        />
      </section>

      <section className="zc-section zc-section--panel" aria-labelledby="data-handling">
        <h2 id="data-handling">Your data goes from Jira to your computer</h2>
        <p>
          ZipCrate for Jira is built on Atlassian Forge and carries the{" "}
          <strong>Runs on Atlassian</strong> badge.
        </p>
        <ul className="zc-points">
          <li>
            <strong>Built in your browser.</strong> Exports run in the browser
            of the person exporting and are saved directly to their computer.
            ZipCrate has no servers of its own and declares no permissions to
            contact servers outside Atlassian.
          </li>
          <li>
            <strong>Respects Jira permissions.</strong> The app only reads Jira
            data that the signed-in user can already see. It never creates,
            changes or deletes Jira data.
          </li>
          <li>
            <strong>Stores only settings and an export log.</strong> These are
            kept in Atlassian's Forge hosted storage for your Jira site. The app
            stores no issue or attachment content. The export log contains
            Atlassian account IDs, not names or email addresses.
          </li>
          <li>
            <strong>Admin-controlled retention.</strong> Export history expires
            after 30 to 365 days, as set by the admin. Uninstalling the app
            removes its stored data.
          </li>
          <li>
            <strong>No extra credentials.</strong> ZipCrate asks for no
            passwords or API tokens.
          </li>
        </ul>
        <p>
          <a href={zipcrateRoutes.security}>Security Policy</a>
          {" · "}
          <a href={zipcrateRoutes.privacy}>Privacy Policy</a>
        </p>
      </section>

      <section className="zc-section" aria-labelledby="pricing">
        <h2 id="pricing">Pricing</h2>
        <p>
          ZipCrate for Jira is <strong>free for up to 10 users</strong>. Larger
          teams can start a free trial and subscribe monthly or annually through
          the Atlassian Marketplace, which handles billing.
        </p>
        <p>
          <a href={zipcrate.marketplacePricingUrl}>
            See current pricing on Atlassian Marketplace
          </a>
        </p>
      </section>

      <section className="zc-section" aria-labelledby="faq">
        <h2 id="faq">Frequently asked questions</h2>
        <div className="zc-faq">
          <details>
            <summary>Does ZipCrate work with Jira Cloud or Jira Data Center?</summary>
            <p>ZipCrate for Jira is available for Jira Cloud.</p>
          </details>
          <details>
            <summary>Can I export only the attachments?</summary>
            <p>
              Yes. Choose <strong>Attachments only</strong> to download each
              issue's attachments into its own folder, with a list and
              checksums. You can also choose <strong>Issue data only</strong> to
              export fields, comments, history, work logs and links without
              downloading attachments.
            </p>
          </details>
          <details>
            <summary>Can users export issues they don't have access to?</summary>
            <p>
              No. Each export uses the permissions of the person running it, so
              two people exporting the same project can get different results.
              Admins can further restrict exports within the app to selected
              groups. This restriction is an additional control, not a security
              boundary, because people with access to an issue can always read
              it through Jira itself.
            </p>
          </details>
          <details>
            <summary>What happens during a very large export?</summary>
            <p>
              ZipCrate splits large exports into ZIP parts. Keep the tab open
              while it runs. For very large exports, use a fast connection and a
              desktop browser with plenty of memory, and lower the attachment
              size limit if the browser runs short of memory. ZipCrate slows
              down automatically when Jira rate-limits requests.
            </p>
          </details>
          <details>
            <summary>Which browsers are supported?</summary>
            <p>Current versions of Chrome, Edge, Firefox and Safari.</p>
          </details>
          <details>
            <summary>Can I export only recent changes?</summary>
            <p>
              Yes. Limit an export to issues updated since a chosen time. After
              a complete export of a project, ZipCrate offers to export only
              what changed since then.
            </p>
          </details>
          <details>
            <summary>How do I check that my exported files are unchanged?</summary>
            <p>
              Use the SHA-256 checksums in <code>manifest.json</code>. The{" "}
              <a href={`${zipcrateRoutes.docs}#check-file-integrity`}>
                documentation
              </a>{" "}
              includes commands for macOS, Linux and Windows. As with any
              archive, check an export before relying on it.
            </p>
          </details>
          <details>
            <summary>What happens to my data if I uninstall ZipCrate?</summary>
            <p>
              Atlassian removes the app's stored settings and export history.
              ZIP files that users already saved stay on their computers.
            </p>
          </details>
          <details>
            <summary>What happens if my trial or subscription ends?</summary>
            <p>
              Exports are blocked until the site has an active subscription or
              trial. The settings page continues to work, and ZIP files you
              already saved remain on your computer.
            </p>
          </details>
          <details>
            <summary>Who handles billing and refunds?</summary>
            <p>
              Subscriptions and trials are managed through the Atlassian
              Marketplace. Atlassian handles billing and refunds for Marketplace
              purchases.
            </p>
          </details>
        </div>
      </section>

      <section className="zc-section" aria-labelledby="support">
        <h2 id="support">Support from Midya Solutions Inc.</h2>
        <p>
          Email <a href={`mailto:${zipcrate.supportEmail}`}>{zipcrate.supportEmail}</a>
          , Monday to Friday, 9:00 AM to 5:00 PM Eastern Time, excluding Ontario
          public holidays. We aim to reply within 2 business days. You can also
          use the{" "}
          <a href={zipcrate.supportPortalUrl}>ZipCrate support portal</a>.
        </p>
        <p>
          When contacting us, include your Jira site address, your ZipCrate
          version and a short description of the problem. Please don't send
          exports or other confidential data unless we ask for a specific file.
        </p>
      </section>

      <section className="zc-cta-band">
        <h2>Save your first Jira archive today</h2>
        <a className="zc-button zc-button--primary" href={marketplaceCta}>
          Try ZipCrate for Jira free
        </a>
      </section>
    </>
  );
}
