import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Automation & agent projects',
  tagline:
    'Post-processing pipelines, LangGraph agents, and in-editor capture tooling',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  // Replace with your production URL after deploying (e.g. Vercel domain).
  url: 'https://your-site.example.com',
  baseUrl: '/',

  organizationName: 'vishwanatha-turing',
  projectName: 'automation-projects-docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // Expand sidebar categories by default (default Docusaurus is collapsed).
          sidebarCollapsed: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: ['@docusaurus/theme-mermaid'],

  plugins: [
    [
      'vercel-analytics',
      {
        debug: false,
        mode: 'auto',
      },
    ],
  ],

  markdown: {
    mermaid: true,
  },

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Project docs',
      logo: {
        alt: 'V',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        href: '/',
      },
      items: [],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Overview',
              to: '/',
            },
          ],
        },
        {
          title: 'Repositories',
          items: [
            {
              label: 'marscode-delivery',
              href: 'https://github.com/vishwanatha-turing/marscode-delivery',
            },
            {
              label: 'pg_agent',
              href: 'https://github.com/vishwanatha-turing/pg_agent',
            },
            {
              label: 'turing-code-completion-capture',
              href: 'https://github.com/vishwanatha-turing/turing-code-completion-capture',
            },
          ],
        },
      ],
      copyright: `Documentation showcase · Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
