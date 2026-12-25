export const zipcrate = {
  name: "ZipCrate for Jira",
  shortName: "ZipCrate",
  provider: "Midya Solutions Inc.",
  address: "4181 2nd Line, Schomberg, Ontario, Canada",
  supportEmail: "support@midya.ca",
  effectiveDate: "December 24, 2026",
  description:
    "ZipCrate for Jira is an Atlassian Forge app from Midya Solutions Inc. It exports Jira data to ZIP, HTML, CSV, JSON and other formats, and runs on Atlassian infrastructure.",
} as const;

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type PolicyDocument = {
  title: string;
  path: "/zipcrate/support" | "/zipcrate/security";
  description: string;
  blocks: PolicyBlock[];
};

export const supportPolicy: PolicyDocument = {
  title: "ZipCrate for Jira: Support Policy",
  path: "/zipcrate/support",
  description:
    "How Midya Solutions Inc. supports the ZipCrate for Jira app, including contact details, hours, response times, scope and escalation.",
  blocks: [
    {
      type: "p",
      text: 'This policy describes how Midya Solutions Inc. supports the ZipCrate for Jira app ("ZipCrate", "the app"). ZipCrate for Jira is provided by Midya Solutions Inc., 4181 2nd Line, Schomberg, Ontario, Canada ("we", "us").',
    },
    { type: "h2", text: "Contact details" },
    {
      type: "ul",
      items: [
        "Support email: support@midya.ca",
        "Provider: Midya Solutions Inc., 4181 2nd Line, Schomberg, Ontario, Canada",
        "When you write to us, please include your Jira site address, the ZipCrate version (shown on the app's admin page), and a short description of the problem. Please do not send exports or other confidential data unless we ask for a specific file.",
      ],
    },
    { type: "h2", text: "Support hours and time zone" },
    {
      type: "ul",
      items: [
        "Monday to Friday, 9:00 AM to 5:00 PM Eastern Time (Toronto, Ontario), excluding Ontario public holidays.",
        "Requests sent outside these hours are handled on the next business day.",
      ],
    },
    { type: "h2", text: "Response times" },
    {
      type: "ul",
      items: [
        "We aim to reply to support requests within 2 business days.",
        "Security reports are acknowledged within 5 business days, and sooner for critical issues. See our Security Policy for details.",
      ],
    },
    { type: "h2", text: "Support scope" },
    { type: "p", text: "We support:" },
    {
      type: "ul",
      items: [
        "Installing, configuring and using ZipCrate for Jira, including export settings, group restrictions, size limits and the export log.",
        "Problems with exports to ZIP, HTML, CSV, JSON or other formats the app produces.",
        "Licensing questions about ZipCrate that Atlassian cannot answer for you. Billing and refunds for Marketplace purchases are handled by Atlassian.",
      ],
    },
    { type: "p", text: "Outside our support scope:" },
    {
      type: "ul",
      items: [
        "Problems in Jira itself or in other apps. Please contact Atlassian or the other app's vendor for those.",
        "Changes made to exported files after they are saved.",
        "Custom development, or requests to change exported files on your behalf.",
      ],
    },
    { type: "h2", text: "Escalation process" },
    {
      type: "ol",
      items: [
        "If your request is not answered within the response time above, or you are not satisfied with the answer, reply to the same email thread and ask for it to be escalated.",
        "The escalated request is reviewed by the owner of Midya Solutions Inc., who will reply by email with a resolution or a clear next step.",
        'Security vulnerabilities should be reported by email to support@midya.ca with "Security" in the subject, and are handled under our Security Policy.',
      ],
    },
  ],
};

export const securityPolicy: PolicyDocument = {
  title: "ZipCrate for Jira: Security Policy",
  path: "/zipcrate/security",
  description:
    "Security practices for the ZipCrate for Jira app, how to report a suspected vulnerability, and how Midya Solutions Inc. handles security incidents.",
  blocks: [
    {
      type: "p",
      text: 'This policy describes the security practices for the ZipCrate for Jira app ("ZipCrate", "the app"), how to report a suspected vulnerability, and how we handle security incidents. ZipCrate for Jira is provided by Midya Solutions Inc., 4181 2nd Line, Schomberg, Ontario, Canada ("we", "us").',
    },
    { type: "h2", text: "Security contact" },
    {
      type: "ul",
      items: ["Security contact: support@midya.ca (Midya Solutions Inc.)"],
    },
    { type: "h2", text: "Security practices" },
    { type: "h3", text: "Architecture" },
    {
      type: "ul",
      items: [
        "ZipCrate is an Atlassian Forge app. It runs on Atlassian's infrastructure and in the browser of the person exporting. It has no servers, databases or external connections of its own.",
        'The app does not use Forge remote, web triggers or external endpoints, and it declares no external permissions, so the Forge platform blocks any call to a server outside Atlassian. It is eligible for the "Runs on Atlassian" badge.',
        "All user interaction happens inside Jira, which only signed-in users can access. The app has no login, credentials or sessions of its own.",
      ],
    },
    { type: "h3", text: "Access control and data handling" },
    {
      type: "ul",
      items: [
        "The app reads Jira only, and only with the signed-in user's own permissions, so nobody can export data they could not already see in Jira. It never creates, changes or deletes Jira data. No product API call runs with app-level permissions.",
        "Admin actions (saving settings and reading the export history) are checked against the Jira administrator permission on every call.",
        "The optional restriction of exports to chosen groups is a convenience control. It cannot give anyone access to data they could not already read through Jira.",
        "The app stores only its settings and a short export log in Forge hosted storage for the customer's site, which Atlassian encrypts in transit (HTTPS) and at rest. The log holds Atlassian account IDs, never names or email addresses, and no issue or attachment content is stored.",
        "Log entries expire after 30 to 365 days, as set by the admin. Uninstalling removes the app's stored data.",
        'A weekly scheduled check reports stored account IDs to Atlassian\'s personal data reporting API. For closed accounts, the account ID is replaced with "closed-account" and the account\'s last-export entries are deleted.',
        "Data residency follows Atlassian's support for Forge hosted storage.",
        "The app asks for no passwords or API tokens and holds no secrets. The back end writes no logs.",
      ],
    },
    { type: "h3", text: "Output safety and dependencies" },
    {
      type: "ul",
      items: [
        "Exported HTML is protected with escaping, an allowlist for rich-text conversion, a link allowlist (http, https and mailto) and a Content-Security-Policy. CSV output is protected against formula injection, and file names are cleaned against path traversal.",
        "Each export includes a SHA-256 manifest, so customers can check file integrity.",
        "Dependencies are kept minimal and locked with committed lock files. npm audit runs before every release, the automated test suite (including injection and path-traversal cases) runs on each release, and GitHub Dependabot alerts are enabled on the repository.",
        "Our accounts use two-step verification.",
      ],
    },
    { type: "h2", text: "Vulnerability reporting" },
    {
      type: "ul",
      items: [
        'Report a suspected vulnerability by email to support@midya.ca, with "Security" in the subject. Include the steps to reproduce it and the ZipCrate version if you can.',
        "We acknowledge reports within 5 business days, and sooner for critical issues.",
        "We follow Atlassian's Security Bug Fix Policy for Marketplace apps and fix issues within its timelines by severity.",
        "Please do not access other customers' data or disrupt Jira sites while investigating, and please give us reasonable time to fix an issue before disclosing it publicly.",
      ],
    },
    { type: "h2", text: "Incident handling" },
    {
      type: "ul",
      items: [
        "We assess each report, confirm whether it affects ZipCrate, and fix confirmed issues within Atlassian's Security Bug Fix Policy timelines.",
        "If a security incident or critical vulnerability affects customers, we notify Atlassian through the Ecosystem support channel and notify affected customers by email to their technical contacts, without undue delay and within the timeframe in Atlassian's security incident notification guidance.",
        "We have read and follow Atlassian's security incident notification guide.",
        "After an incident we review what happened and update our practices where needed.",
      ],
    },
  ],
};

export const zipcrateRoutes = {
  hub: "/zipcrate",
  support: "/zipcrate/support",
  security: "/zipcrate/security",
} as const;
