import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/caulk-site/',
  title: 'Caulk',
  description:
    'Deterministic, local-first security scanner for Python source code, secrets, dependencies, Git history, web endpoints, and server logs.',
  lang: 'en-US',
  appearance: 'dark',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: 'https://kunal-gswm.github.io/caulk-site',
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/caulk-site/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0d0f12' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Caulk — Deterministic Security Scanner (v0.8.0)' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Find exposed secrets, vulnerable dependencies, insecure Python patterns, web misconfigurations, and suspicious server-log activity from one local-first CLI.',
      },
    ],
    ['meta', { property: 'og:image', content: '/caulk-site/og-card.svg' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
      },
    ],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Caulk',

    nav: [
      { text: 'Product', link: '/#capabilities' },
      { text: 'Features', link: '/#how-it-works' },
      { text: 'Documentation', link: '/docs/getting-started/introduction' },
      { text: 'Changelog', link: '/docs/reference/changelog' },
      { text: 'PyPI', link: 'https://pypi.org/project/caulk-security/' },
      { text: 'GitHub', link: 'https://github.com/kunal-gswm/caulk' },
    ],

    sidebar: {
      '/docs/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/docs/getting-started/introduction' },
            { text: 'Installation', link: '/docs/getting-started/installation' },
            { text: 'Quick Start', link: '/docs/getting-started/quick-start' },
            { text: 'First Scan', link: '/docs/getting-started/first-scan' },
          ],
        },
        {
          text: 'Core Features',
          items: [
            { text: 'Source Scanning', link: '/docs/features/source-scanning' },
            { text: 'Secret Detection', link: '/docs/features/secret-detection' },
            { text: 'Dependency Scanning', link: '/docs/features/dependency-scanning' },
            { text: 'Git History', link: '/docs/features/git-history' },
            { text: 'Web Security Inspector', link: '/docs/features/web-inspector' },
            { text: 'Log Analyzer', link: '/docs/features/log-analyzer' },
          ],
        },
        {
          text: 'Configuration',
          items: [
            { text: '.caulk.toml', link: '/docs/configuration/caulk-toml' },
            { text: 'Severity Levels', link: '/docs/configuration/severity-levels' },
            { text: 'Rule Suppressions', link: '/docs/configuration/rule-suppressions' },
            { text: 'Output Formats', link: '/docs/configuration/output-formats' },
            { text: 'Request Limits', link: '/docs/configuration/request-limits' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'CLI Commands', link: '/docs/reference/cli-commands' },
            { text: 'Detection Rules', link: '/docs/reference/detection-rules' },
            { text: 'Finding Classifications', link: '/docs/reference/finding-classifications' },
            { text: 'Exit Codes', link: '/docs/reference/exit-codes' },
            { text: 'JSON Schema', link: '/docs/reference/json-schema' },
            { text: 'SARIF Output', link: '/docs/reference/sarif-output' },
            { text: 'Changelog', link: '/docs/reference/changelog' },
          ],
        },
        {
          text: 'Integrations',
          items: [
            { text: 'GitHub Actions', link: '/docs/integrations/github-actions' },
            { text: 'Pre-commit', link: '/docs/integrations/pre-commit' },
          ],
        },
        {
          text: 'Security',
          items: [
            { text: 'Threat Model', link: '/docs/security/threat-model' },
            { text: 'SSRF Protection', link: '/docs/security/ssrf-protection' },
            { text: 'Web Scanning Safety', link: '/docs/security/web-scanning-safety' },
            { text: 'Evaluation & Limitations', link: '/docs/security/limitations' },
            { text: 'Vulnerability Reporting', link: '/docs/security/vulnerability-reporting' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/kunal-gswm/caulk' }],

    editLink: {
      pattern: 'https://github.com/kunal-gswm/caulk/tree/main',
      text: 'View source on GitHub',
    },

    footer: {
      message:
        'Released under the MIT License. Local-first & deterministic — offline by default; network calls are strictly opt-in (--check-vulns, web scan).',
      copyright: 'Caulk Contributors · v0.8.0',
    },
  },
})
