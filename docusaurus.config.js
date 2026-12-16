// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Torque',
  tagline: 'Torque Online Help',
  url: 'https://docs.qtorque.io/',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  favicon: 'img/favicon.ico',
  organizationName: 'QualiTorque', // Usually your GitHub org/user name.
  projectName: 'torque-docs', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
      type: 'text/css',
    },
  ],
  future: {
    v4: true,
    faster: true,
  },
  // scripts: [
  //   // One Trust Cookie policy
  //   {
  //     src: 'https://cdn.cookielaw.org/consent/31859194-4ed7-4958-bfc5-08046e0f6ab7/OtAutoBlock.js',
  //     type: "text/javascript",
  //   },
  //   {
  //     src: 'https://cdn.cookielaw.org/scripttemplates/otSDKStub.js',
  //     charset: 'UTF-8',
  //     type: "text/javascript",
  //     "data-domain-script": "31859194-4ed7-4958-bfc5-08046e0f6ab7"
  //   },
  //   {  src: 'http://docs.qtorque.io/one-trust.js',
  //     type: "text/javascript"
  //   }
  // ],
  plugins: [
    require.resolve("docusaurus-plugin-sass"),
    'docusaurus-plugin-image-zoom',
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Old URLs kept alive after the folder and page renames (product Help links use them).
        redirects: [
          { from: '/torque-agent/Torque-Agent-Intro', to: '/agent/Agent-Intro' },
          { from: '/torque-agent/Install-and-connect-self-hosted-agent', to: '/agent/Install-and-connect-self-hosted-agent' },
          { from: '/torque-agent/advanced-settings', to: '/agent/advanced-settings' },
          { from: '/torque-agent/agent-requirements', to: '/agent/agent-requirements' },
          { from: '/torque-agent/service-accounts-for-aws', to: '/agent/service-accounts-for-aws' },
          { from: '/torque-agent/service-accounts-for-azure', to: '/agent/service-accounts-for-azure' },
          { from: '/torque-agent/service-accounts-for-gcp', to: '/agent/service-accounts-for-gcp' },
          { from: '/torque-agent/torque-agent-on-azure-vmss', to: '/agent/agent-on-azure-vmss' },
          { from: '/torque-agent/torque-agent-on-suse-rke2', to: '/agent/agent-on-suse-rke2' },
          { from: '/torque-agent/torque-docker-agent', to: '/agent/docker-agent' },
          { from: '/torque-agent/torque-outbound-ports', to: '/agent/outbound-ports' },
          { from: '/rest-api/torque_api_tokens', to: '/rest-api/api-tokens' },
          { from: '/overview/torque-terminology', to: '/overview/terminology' },
          { from: '/eco-system/dev-tools/torque-cli', to: '/eco-system/dev-tools/cli' },
          { from: '/blueprint-designer-guide/torque-assets-markers', to: '/blueprint-designer-guide/assets-markers' },
        ],
      },
    ],
  ],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          // Please change this to your repo.
          editUrl: 'https://github.com/QualiTorque/torque-docs/tree/master/',
        },
        theme: {
          customCss: [
            require.resolve('./src/css/custom.css'),
            require.resolve('./src/css/footer.scss'),
            require.resolve('./src/css/dark-mode.scss'),            
          ],
        },
        sitemap: {
          lastmod: 'date',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
          createSitemapItems: async (params) => {
            const {defaultCreateSitemapItems, ...rest} = params;
            const items = await defaultCreateSitemapItems(rest);
            return items.filter((item) => !item.url.includes('/page/'));
          },
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      ({
        hashed: true,
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        searchResultContextMaxLength: 80,
        explicitSearchResultPath: true,
        docsRouteBasePath: '/',
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: false,
      },
      zoom: {
        // Click a screenshot to view it larger (docusaurus-plugin-image-zoom). Images in tables, such as the green dots on the roles page, are left out.
        selector: '.markdown img:not(table img)',
        background: {
          light: 'rgb(255, 255, 255)',
          dark: 'rgb(30, 30, 30)',
        },
      },
      navbar: {
        title: '',
        hideOnScroll: true,
        logo: {
          alt: 'Torque',
          src: '/img/logo.png',
          srcDark: '/img/logo-dm.png',
        },
        items: [
          {
            label: 'Announcements',
            href: 'https://github.com/QualiTorque/torque-docs/discussions/categories/announcements',
            className: 'header-link',
            position: 'right',
          },
          {
            label: 'GitHub',
            href: 'https://github.com/QualiTorque/torque-docs',
            className: 'header-link',
            position: 'right',
          },
        ],
      },
      footer: {
        links: [
          {
            title: 'Company',
            items: [
              {
                label: 'Quali Website',
                href: 'https://www.quali.com/',
              },
              {
                label: 'Careers',
                href: 'https://www.quali.com/careers/',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'GitHub Community',
                href: 'https://github.com/QualiTorque/torque-docs/discussions',
              }
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Quali blog',
                href: 'https://www.quali.com/blog/',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/QualiTorque/torque-docs',
              },
            ],
          },
        ]
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'powershell'],
      },
    }),
};

module.exports = config;