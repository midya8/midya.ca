export const zipcrate = {
  name: "ZipCrate for Jira",
  shortName: "ZipCrate",
  provider: "Midya Solutions Inc.",
  supportEmail: "support@midya.ca",
  marketplaceUrl:
    "https://marketplace.atlassian.com/apps/4234325774/zipcrate-for-jira",
  marketplaceCtaUrl:
    "https://marketplace.atlassian.com/apps/4234325774/zipcrate-for-jira?utm_source=midya_ca&utm_medium=website&utm_campaign=zipcrate_launch",
  marketplacePricingUrl:
    "https://marketplace.atlassian.com/apps/4234325774/zipcrate-for-jira?tab=pricing&utm_source=midya_ca&utm_medium=website&utm_campaign=zipcrate_launch",
  supportPortalUrl:
    "https://midyara-1792981920246.atlassian.net/servicedesk/customer/portal/1",
  ogImage: "https://midya.ca/zipcrate/banner-new.png",
  ogImageAlt:
    "ZipCrate for Jira by Midya Solutions, showing the offline viewer for an exported Jira project",
  ogImageWidth: 1120,
  ogImageHeight: 548,
} as const;

export const zipcrateRoutes = {
  hub: "/zipcrate",
  docs: "/zipcrate/docs",
  privacy: "/zipcrate/privacy",
  eula: "/zipcrate/eula",
  support: "/zipcrate/support",
  security: "/zipcrate/security",
} as const;

export type ZipCratePath =
  (typeof zipcrateRoutes)[keyof typeof zipcrateRoutes];

export type ZipCratePageMeta = {
  path: ZipCratePath;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
};

export const zipcratePages: ZipCratePageMeta[] = [
  {
    path: zipcrateRoutes.hub,
    title: "ZipCrate for Jira: Export Jira Projects and Attachments",
    description:
      "Export Jira projects or JQL searches to ZIP with attachments, comments and history. Read exports offline in HTML, CSV and JSON. Free for up to 10 users.",
    canonical: "https://midya.ca/zipcrate",
    ogTitle: "ZipCrate for Jira: Export Jira Projects and Attachments",
    ogDescription:
      "Export Jira projects or JQL searches to ZIP with attachments, comments and history. Read exports offline in HTML, CSV and JSON. Free for up to 10 users.",
    ogImage: zipcrate.ogImage,
    ogImageAlt: zipcrate.ogImageAlt,
  },
  {
    path: zipcrateRoutes.docs,
    title: "ZipCrate for Jira: Documentation",
    description:
      "ZipCrate for Jira, provided by Midya Solutions Inc., saves Jira issues, with everything attached to them, as ZIP files on your computer.",
    canonical: "https://midya.ca/zipcrate/docs",
    ogTitle: "ZipCrate for Jira: Documentation",
    ogDescription:
      "ZipCrate for Jira, provided by Midya Solutions Inc., saves Jira issues, with everything attached to them, as ZIP files on your computer.",
    ogImage: zipcrate.ogImage,
    ogImageAlt: zipcrate.ogImageAlt,
  },
  {
    path: zipcrateRoutes.privacy,
    title: "ZipCrate for Jira: Privacy Policy",
    description:
      'This policy explains what personal information the ZipCrate for Jira app ("ZipCrate", "the app") handles, and what we handle when you buy the app or contact us.',
    canonical: "https://midya.ca/zipcrate/privacy",
    ogTitle: "ZipCrate for Jira: Privacy Policy",
    ogDescription:
      'This policy explains what personal information the ZipCrate for Jira app ("ZipCrate", "the app") handles, and what we handle when you buy the app or contact us.',
    ogImage: zipcrate.ogImage,
    ogImageAlt: zipcrate.ogImageAlt,
  },
  {
    path: zipcrateRoutes.eula,
    title: "ZipCrate for Jira: End User License Agreement",
    description:
      'This agreement is between Midya Solutions Inc. ("we", "us") and the organization that installs ZipCrate for Jira ("you").',
    canonical: "https://midya.ca/zipcrate/eula",
    ogTitle: "ZipCrate for Jira: End User License Agreement",
    ogDescription:
      'This agreement is between Midya Solutions Inc. ("we", "us") and the organization that installs ZipCrate for Jira ("you").',
    ogImage: zipcrate.ogImage,
    ogImageAlt: zipcrate.ogImageAlt,
  },
  {
    path: zipcrateRoutes.support,
    title: "ZipCrate for Jira: Support Policy",
    description:
      'This policy describes how Midya Solutions Inc. supports the ZipCrate for Jira app ("ZipCrate", "the app").',
    canonical: "https://midya.ca/zipcrate/support",
    ogTitle: "ZipCrate for Jira: Support Policy",
    ogDescription:
      'This policy describes how Midya Solutions Inc. supports the ZipCrate for Jira app ("ZipCrate", "the app").',
    ogImage: zipcrate.ogImage,
    ogImageAlt: zipcrate.ogImageAlt,
  },
  {
    path: zipcrateRoutes.security,
    title: "ZipCrate for Jira: Security Policy",
    description:
      'This policy describes the security practices for the ZipCrate for Jira app ("ZipCrate", "the app"), how to report a suspected vulnerability, and how we handle security incidents.',
    canonical: "https://midya.ca/zipcrate/security",
    ogTitle: "ZipCrate for Jira: Security Policy",
    ogDescription:
      'This policy describes the security practices for the ZipCrate for Jira app ("ZipCrate", "the app"), how to report a suspected vulnerability, and how we handle security incidents.',
    ogImage: zipcrate.ogImage,
    ogImageAlt: zipcrate.ogImageAlt,
  },
];

export function getZipCratePage(path: string): ZipCratePageMeta | undefined {
  return zipcratePages.find((page) => page.path === path);
}
