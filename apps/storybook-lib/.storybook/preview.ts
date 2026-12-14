import '../src/styles.css';

import addonDocs from '@storybook/addon-docs';
import addonLinks from '@storybook/addon-links';
import { definePreview } from '@storybook/react-vite';

export default definePreview({
  tags: ['autodocs'],
  addons: [addonDocs(), addonLinks()],
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: { sort: 'requiredFirst', disableSaveFromUI: true },
    layout: 'fullscreen',
  },
});
