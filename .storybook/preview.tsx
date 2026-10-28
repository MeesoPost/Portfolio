import type { Preview } from '@storybook/react-vite';
import { Page } from '@utrecht/component-library-react';
import { MemoryRouter } from 'react-router-dom';
import '@utrecht/design-tokens/dist/index.css';
import '../src/index.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    // Render stories in Docs in een iframe, zodat index.css (donkere modus) niet
    // op de witte docs-achtergrond van Storybook terechtkomt.
    docs: { story: { inline: false, height: '500px' } },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Page>
          <Story />
        </Page>
      </MemoryRouter>
    ),
  ],
};

export default preview;
