# ZipCrate for Jira: Documentation

Last updated: December 29, 2026

ZipCrate for Jira, provided by Midya Solutions Inc., saves Jira issues, with everything attached to them, as ZIP files on your computer.

**Contents**

- [User guide](#user-guide)
  - [Start an export](#start-an-export)
  - [What's in the ZIP](#whats-in-the-zip)
  - [Good to know](#good-to-know)
  - [Troubleshooting](#troubleshooting)
- [Admin guide](#admin-guide)
  - [Install](#install)
  - [Settings](#settings)
  - [Export history](#export-history)
  - [Data and privacy](#data-and-privacy)
  - [Support](#support)
  - [Licensing](#licensing)
  - [Uninstall](#uninstall)

## User guide

### Start an export

Open ZipCrate export in either of these ways:

- **A space:** open the space and choose **ZipCrate export** in its sidebar, under **Apps**.
- **Anything else:** open **ZipCrate export** from the **Apps** menu in Jira's navigation. Pick a space, or write a JQL search.

#### Choose what to export

| Option | What you get |
| --- | --- |
| Everything | Issue data and attachments |
| Issue data only | Fields, comments, history, work logs and links; attachments are listed but not downloaded |
| Attachments only | The attachment files, a folder per issue, with a list and checksums |

#### Choose which issues

- **All issues in a space, or the issues a JQL search finds.** Use **Check search** to see how many match.
- **Only issues updated since:** limits the export to recent changes. After a complete export of a space, ZipCrate offers **Export only what changed since then**.

#### More options

- **ZIP part size (250 MB to 2 GB):** bigger exports are split into numbered parts.
- **Skip attachments larger than a size you choose.** Skipped files are listed in `attachments.csv` with a link to download them from Jira.
- **Readable HTML pages and the offline viewer** (on by default).
- **Web links** (one extra request per issue).

#### Run the export

Select **Start export**. Keep the tab open while it runs. You can save each ZIP part as soon as it is ready. **Stop export** ends the run early; what was exported so far is still saved, marked as incomplete.

### What's in the ZIP

```text
ZipCrate_SHOP_2026-12-07_1530/
 index.html                  offline viewer: open it in a browser
 README.txt                  what the export contains, and its totals
 manifest.json               every file with its size, SHA-256 checksum and ZIP part
 issues.csv                  one row per issue, one column per field
 comments.csv  history.csv  worklogs.csv  links.csv  attachments.csv
 errors.json                 anything that could not be exported (only if there was something)
 project/                    space configuration: components, versions, statuses, roles, fields
 issues/SHOP-1/issue.json    everything Jira returned for the issue
 issues/SHOP-1/issue.html    the same issue as a readable page
 issues/SHOP-1/attachments/  the issue's files, with their original names
```

#### Open the export

- **Several parts?** Each part is a normal ZIP. Extract all of them into the same folder, then open `index.html`.
- **CSV files** use UTF-8 and open in Excel, Google Sheets and Numbers. Cells longer than 32,000 characters are shortened for Excel; `issue.json` has the full text. Cells that would run as formulas start with an apostrophe.

#### Check file integrity

`manifest.json` has the SHA-256 checksum of every file.

| System | Command |
| --- | --- |
| macOS and Linux | `shasum -a 256 <file>` |
| Windows | `certutil -hashfile <file> SHA256` |

### Good to know

- Exports include only what you can see in Jira. Two people exporting the same space can get different results.
- The export runs in your browser. Data goes from Jira to your computer and nowhere else.
- **Very large exports:** a fast connection and a desktop browser with plenty of memory help. Lower the attachment size limit if the browser runs short of memory.
- Jira limits how fast apps can read data. ZipCrate slows down automatically when Jira asks it to, and shows a note while it waits.
- **Supported browsers:** current Chrome, Edge, Firefox and Safari.

### Troubleshooting

| You see | What to do |
| --- | --- |
| "Exports are limited to certain groups" | A Jira admin has limited exports. Ask them to add you to an allowed group. |
| "ZipCrate needs an active subscription" | Ask a Jira admin to check the app under **Apps › Manage apps**. |
| A JQL error under the search | Fix the query; it must work in Jira's own issue search. |
| Attachments marked "failed" | Listed in `attachments.csv` and `errors.json`. Run a new export later, or download them from Jira. |
| Fewer issues than expected | You can only export issues you have permission to see. |

## Admin guide

### Install

Install ZipCrate for Jira from the [Atlassian Marketplace](https://marketplace.atlassian.com/apps/4234325774/zipcrate-for-jira) (**Jira settings › Apps › Explore more apps**). A free trial is available.

After installing, people find **ZipCrate export** in each space's sidebar and in Jira's **Apps** menu. Admins find ZipCrate settings under **Jira settings › Apps**, or through **Configure** in **Manage apps**.

### Settings

| Setting | What it does | Default |
| --- | --- | --- |
| Who can export | Everyone who can open ZipCrate, or only members of chosen groups | Everyone |
| Largest attachment to download | Bigger files are listed in `attachments.csv`, not downloaded. Higher limits need more browser memory. | 100 MB |
| Default ZIP part size | Size at which exports are split into parts; people can change it per export | 1 GB |
| Include web links by default | Adds web links to exports (one extra request per issue) | On |
| Keep export history for | How long export history entries are kept | 365 days |

Exports always follow Jira's permissions: people can only export issues they can already see. The group restriction is an extra control on top of that, applied in the app. It is not a security boundary, because people with access to an issue can always read it through Jira itself.

### Export history

The settings page lists every export: who started it, when, what it covered (space or JQL search), the mode, the result, the number of issues and attachments, the size and the time it took.

- **Download CSV** saves the history (up to 10,000 entries), including the JQL of each export.
- **"Not finished"** means the browser tab was closed before the export ended.
- Entries are deleted automatically after the retention period.

### Data and privacy

- Exports are built in the browser of the person exporting. Issue data never passes through any server other than Jira's, and ZipCrate cannot send data outside Atlassian.
- ZipCrate stores its settings and the export history in Atlassian's storage for your site. The history holds Atlassian account IDs, not names or emails.
- Every week ZipCrate checks for closed Atlassian accounts and anonymizes them in the history.

Details: [Privacy Policy](https://midya.ca/zipcrate/privacy). See also the [Security Policy](https://midya.ca/zipcrate/security).

### Support

Email [support@midya.ca](mailto:support@midya.ca), Monday to Friday, 9:00 to 17:00 Eastern Time. We aim to reply within 2 business days. See the [Support Policy](https://midya.ca/zipcrate/support) for details.

### Licensing

- ZipCrate checks the site's Marketplace subscription. When it is not active, the export pages say so and exports are blocked. The settings page keeps working.
- Trials show a "Trial" label on the export page.

### Uninstall

Go to **Jira settings › Apps › Manage apps › ZipCrate for Jira › Uninstall**. Atlassian removes the app's stored settings and history. ZIP files your users saved stay on their computers.
