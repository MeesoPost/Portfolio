import type { Meta, StoryObj } from '@storybook/react-vite';
import ProjectCard from './ProjectCard';
import voorbeeld from '../../assets/voorbeeld.svg';

const meta = {
  title: 'Components/ProjectCard',
  component: ProjectCard,
  parameters: { layout: 'padded' },
  args: {
    title: 'Gemeente Voorbeeld',
    status: 'contributed',
    description:
      'Collaboration between Frameless, NL Design System and VNG to help new municipalities get started with their website.',
    imageSrc: voorbeeld,
    imageAlt: 'Gemeente Voorbeeld website preview',
    tags: ['Next.js', 'typescript', 'NL Design System', 'Utrecht Components'],
  },
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSources: Story = {
  args: {
    sources: [{ name: 'Gemeente Voorbeeld', url: 'https://gemeentevoorbeeld.nl' }],
  },
};

export const WithDemoAndSources: Story = {
  args: {
    demoUrl: 'https://example.com',
    sources: [{ name: 'Broncode', url: 'https://github.com/MeesoPost/Portfolio' }],
  },
};
