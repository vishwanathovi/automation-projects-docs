import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Projects',
      items: [
        'projects/marscode-delivery',
        'projects/pg-agent',
        'projects/vscode-tab-capture',
        'projects/delivery-leadership',
      ],
    },
  ],
};

export default sidebars;
