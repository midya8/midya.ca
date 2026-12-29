# ZipCrate for Jira: Privacy Policy

Effective date: December 29, 2026  
Last updated: December 29, 2026

This policy explains what personal information the ZipCrate for Jira app ("ZipCrate", "the app") handles, and what we handle when you buy the app or contact us. The app is provided by Midya Solutions Inc. ("we", "us"). We follow Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and other privacy laws that apply to us.

**Contents**

- [Summary](#summary)
- [Data the app reads](#data-the-app-reads)
- [Data the app stores](#data-the-app-stores)
- [Closed accounts](#closed-accounts)
- [Information we receive outside the app](#information-we-receive-outside-the-app)
- [Who can access the data](#who-can-access-the-data)
- [Service providers](#service-providers)
- [Deleting data](#deleting-data)
- [Your rights](#your-rights)
- [Security](#security)
- [Children](#children)
- [Changes](#changes)
- [Contact](#contact)

## Summary

- ZipCrate runs entirely on Atlassian's cloud and in your browser. It has no servers of its own.
- Issue data that you export goes straight from Jira to your computer. It is never sent to us or to anyone else.
- The app stores only its settings and a short export log, in Atlassian's storage for your Jira site. The log holds Atlassian account IDs, not names or email addresses.
- We do not use cookies, analytics or tracking in the app.
- We do not sell personal information.

## Data the app reads

When someone runs an export, the app reads from Jira, with that person's own Jira permissions:

- issues and all their fields, comments, change history, work logs, issue links and web links
- attachments
- space (project) configuration: components, versions, statuses and roles
- the names and Atlassian account IDs of people who appear in that data

This happens in the browser of the person exporting. The app writes the data into ZIP files that the browser saves on that person's computer. From then on, the files are under the control of that person and their organization.

To show the admin page, the app also reads group names (for the export restriction) and the display names of people listed in the export history. These are shown on screen and not stored.

## Data the app stores

The app stores the following in Atlassian's Forge hosted storage for your Jira site:

| Data | Purpose | Kept for |
| --- | --- | --- |
| Settings: allowed groups (names and IDs), size limits, defaults, history retention | Applying your admins' choices | Until the app is uninstalled |
| Export log: Atlassian account ID of the person exporting, start and end time, the space key or the JQL query, export mode, result, counts, size, duration and any error message | Export history for Jira admins | 30 to 365 days, as set by your admins (365 by default) |
| Last export per person and space: account ID, space key, start time and mode | Offering "export only what changed since then" | The same period as the export log |

JQL queries are stored as written. If a query contains personal information (for example a person's name), that text is kept in the export log for the retention period.

We cannot read this stored data. It belongs to your Jira site and is shown only inside your site.

## Closed accounts

Once a week the app asks Atlassian which of the stored account IDs belong to closed accounts, using Atlassian's personal data reporting API. For those accounts it replaces the account ID in the export log with "closed-account" and deletes their "last export" entries.

## Information we receive outside the app

- **Purchases and trials.** Atlassian handles ordering and payment. Atlassian shares licence details with us: your organization's name, your Jira site address, the licence type and term, and the names and email addresses of the technical and billing contacts. We use them to manage licences, provide support and send notices about the app. We keep them while you are a customer and for up to 7 years after, as tax and accounting records require.
- **Usage information from Atlassian.** Atlassian gives app providers aggregated figures about their apps, such as installations, invocations and errors. These do not contain your Jira content.
- **Support.** When you email us, we receive your name, email address and whatever you include. We use it only to answer you, and keep it for up to 2 years after your request is closed. Please do not send exports or other confidential data unless we ask for a specific file.

## Who can access the data

- Exports contain only what the person exporting can already see in Jira.
- The export history is shown only to Jira administrators.
- The data the app stores stays in Atlassian's cloud. The app has no feature that sends it to us or to any third party, and its configuration does not allow it to contact any server outside Atlassian.

## Service providers

| Provider | What for | More |
| --- | --- | --- |
| Atlassian | Hosts the app and its storage; Marketplace sales and licensing | [Atlassian Privacy Policy](https://www.atlassian.com/legal/privacy-policy) |
| Google | Our email, for support requests | [Google Privacy Policy](https://policies.google.com/privacy) |

These providers may store information outside Canada, including in the United States, where it is subject to the laws of that country. We use no other service providers for personal information.

## Deleting data

- Export history entries are deleted automatically when their retention period ends.
- Uninstalling the app removes its stored data, as described in Atlassian's Forge documentation.
- ZIP files saved by your users are outside the app's control. Delete them as your own policies require.

## Your rights

Your organization controls the data in your Jira site and decides how it is used. For requests about personal information in your site (access, correction or deletion), contact your Jira site administrator.

For personal information that we hold ourselves (licence contacts and support emails), you can ask us for access, correction or deletion, or withdraw your consent where we rely on it, by emailing us. We answer within 30 days. If you are not satisfied with our answer, you can complain to the [Office of the Privacy Commissioner of Canada](https://www.priv.gc.ca) or to your local privacy authority.

## Security

We protect the information we hold with access controls, two-step verification on our accounts, and by keeping as little as possible. The app's own data is protected by Atlassian's security controls.

## Children

The app is a business tool and is not directed at children.

## Changes

We will publish any change to this policy at this address and update the effective date.

## Contact

Privacy Officer  
Midya Solutions Inc.  
[support@midya.ca](mailto:support@midya.ca)
