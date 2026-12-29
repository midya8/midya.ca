# ZipCrate for Jira: Security Policy

Effective date: December 24, 2026  
Last updated: December 29, 2026

This policy describes the security practices for the ZipCrate for Jira app ("ZipCrate", "the app"), how to report a suspected vulnerability, and how we handle security incidents. ZipCrate for Jira is provided by Midya Solutions Inc. ("we", "us").

## Security contact

- Security contact: [support@midya.ca](mailto:support@midya.ca) (Midya Solutions Inc.)

## Security practices

### Architecture

- ZipCrate is an Atlassian Forge app. It runs on Atlassian's infrastructure and in the browser of the person exporting. It has no servers, databases or external connections of its own.
- The app does not use Forge remote, web triggers or external endpoints, and it declares no external permissions, so the Forge platform blocks any call to a server outside Atlassian. It is eligible for the "Runs on Atlassian" badge.
- All user interaction happens inside Jira, which only signed-in users can access. The app has no login, credentials or sessions of its own.

### Access control and data handling

- The app reads Jira only, and only with the signed-in user's own permissions, so nobody can export data they could not already see in Jira. It never creates, changes or deletes Jira data. No product API call runs with app-level permissions.
- Admin actions (saving settings and reading the export history) are checked against the Jira administrator permission on every call.
- The optional restriction of exports to chosen groups is a convenience control. It cannot give anyone access to data they could not already read through Jira.
- The app stores only its settings and a short export log in Forge hosted storage for the customer's site, which Atlassian encrypts in transit (HTTPS) and at rest. The log holds Atlassian account IDs, never names or email addresses, and no issue or attachment content is stored.
- Log entries expire after 30 to 365 days, as set by the admin. Uninstalling removes the app's stored data.
- A weekly scheduled check reports stored account IDs to Atlassian's personal data reporting API. For closed accounts, the account ID is replaced with "closed-account" and the account's last-export entries are deleted.
- Data residency follows Atlassian's support for Forge hosted storage.
- The app asks for no passwords or API tokens and holds no secrets. The back end writes no logs.

For details about the personal information we handle, see the [Privacy Policy](https://midya.ca/zipcrate/privacy).

### Output safety and dependencies

- Exported HTML is protected with escaping, an allowlist for rich-text conversion, a link allowlist (http, https and mailto) and a Content-Security-Policy. CSV output is protected against formula injection, and file names are cleaned against path traversal.
- Each export includes a SHA-256 manifest, so customers can check file integrity.
- Dependencies are kept minimal and locked with committed lock files. npm audit runs before every release, the automated test suite (including injection and path-traversal cases) runs on each release, and GitHub Dependabot alerts are enabled on the repository.
- Our accounts use two-step verification.

## Vulnerability reporting

- Report a suspected vulnerability by email to [support@midya.ca](mailto:support@midya.ca), with "Security" in the subject. Include the steps to reproduce it and the ZipCrate version if you can.
- We acknowledge reports within 5 business days, and sooner for critical issues.
- We follow Atlassian's Security Bug Fix Policy for Marketplace apps and fix issues within its timelines by severity.
- Please do not access other customers' data or disrupt Jira sites while investigating, and please give us reasonable time to fix an issue before disclosing it publicly.

## Incident handling

- We assess each report, confirm whether it affects ZipCrate, and fix confirmed issues within Atlassian's Security Bug Fix Policy timelines.
- If a security incident or critical vulnerability affects customers, we notify Atlassian through the Ecosystem support channel and notify affected customers by email to their technical contacts, without undue delay and within the timeframe in Atlassian's security incident notification guidance.
- We have read and follow Atlassian's security incident notification guide.
- After an incident we review what happened and update our practices where needed.
