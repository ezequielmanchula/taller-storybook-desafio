import type { Meta, StoryObj } from '@storybook/react-vite';
import RefactoredShowcase from '../components/RefactoredShowcase';

const meta: Meta<typeof RefactoredShowcase> = {
  title: 'Showcase/RefactoredShowcase',
  component: RefactoredShowcase,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof RefactoredShowcase>;

export const Tarjeta: Story = {};
