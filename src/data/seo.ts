import { FAQ_ITEMS, QEDIT_RELEASE } from './qeditData';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  jsonLd: Record<string, unknown>;
}

export function getRouteSeo(pathname: string): RouteSeoMeta {
  const isPrivacy = pathname.startsWith('/privacy');
  const baseUrl = QEDIT_RELEASE.siteUrl;
  const ogImage = `${baseUrl}/og-image.png`;

  if (isPrivacy) {
    return {
      title: `Privacy Policy — ${QEDIT_RELEASE.appName} (${QEDIT_RELEASE.packageId})`,
      description:
        'Official privacy policy for QEdit Pro Android code editor (com.drkingbd.qeditpro). Zero ads, zero analytics, on-device Git & SQLite, and scoped HTTPS integrations.',
      canonical: `${baseUrl}/privacy/`,
      ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${QEDIT_RELEASE.appName} Privacy Policy`,
        url: `${baseUrl}/privacy/`,
        dateModified: '2026-12-06',
        about: {
          '@type': 'SoftwareApplication',
          name: QEDIT_RELEASE.appName,
          identifier: QEDIT_RELEASE.packageId,
          operatingSystem: 'Android 7.0+',
        },
      },
    };
  }

  return {
    title: 'QEdit Pro — Fast Android Code Editor & Offline IDE (255 Languages, 35 Runtimes)',
    description:
      'QEdit Pro (com.drkingbd.qeditpro) is a 2.5 MB Material 3 Android code & text studio with 255 syntax languages, 35 compiler runtimes, 200 MB streaming I/O, on-device Git, Cloudflare Workers, and zero tracking.',
    canonical: `${baseUrl}/`,
    ogImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: QEDIT_RELEASE.appName,
          alternateName: 'QEdit',
          identifier: QEDIT_RELEASE.packageId,
          applicationCategory: 'DeveloperApplication',
          applicationSubCategory: 'Code Editor & Mobile IDE',
          operatingSystem: 'Android 7.0+ (API 24–36)',
          softwareVersion: QEDIT_RELEASE.versionName,
          fileSize: QEDIT_RELEASE.apkSize,
          downloadUrl: `${baseUrl}${QEDIT_RELEASE.apkDownloadUrl}`,
          url: `${baseUrl}/`,
          image: ogImage,
          screenshot: ogImage,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          author: {
            '@type': 'Person',
            name: 'drkingbd',
            url: QEDIT_RELEASE.telegramUrl,
            sameAs: [QEDIT_RELEASE.githubUrl, QEDIT_RELEASE.telegramUrl],
          },
          featureList: [
            '255 syntax highlighting languages with O(N) declarative tokenization',
            '35 online & offline compiler runtimes including native SQLite 3',
            '100–200 MB sparse-indexed LRU-paged streaming file engine',
            'On-device Git version control and HTTPS GitHub synchronization',
            'Cloudflare Workers analyzer, edge simulator, and direct deployment',
            '127.0.0.1 loopback HTTP/1.1 preview server for HTML, Markdown, and SVG',
            'Offline JavaScript deobfuscator and NPM dependency scanner',
            'Data Safety Guard secret scanner with one-tap redacted sharing',
            '10 curated syntax themes and Material 3 Expressive Parametric Studio',
            'Zero ads, zero analytics, and zero tracking SDKs',
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
        {
          '@type': 'WebSite',
          name: QEDIT_RELEASE.appName,
          url: `${baseUrl}/`,
        },
      ],
    },
  };
}

export function renderSeoHeadTags(meta: RouteSeoMeta): string {
  const esc = (value: string) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="keywords" content="QEdit Pro, Android code editor, mobile IDE, Android text editor, offline SQLite Android, Git on Android, Cloudflare Workers mobile, Kotlin Compose editor, com.drkingbd.qeditpro" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${esc(meta.canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(QEDIT_RELEASE.appName)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(meta.canonical)}" />`,
    `<meta property="og:image" content="${esc(meta.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="QEdit Pro — Desktop-Grade Code Studio for Android" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(meta.ogImage)}" />`,
    `<script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`,
  ].join('\n    ');
}
