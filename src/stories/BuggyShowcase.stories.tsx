import type { Meta, StoryObj } from '@storybook/react-vite';
import { BuggyShowcase } from '../components/BuggyShowcase';

const meta: Meta<typeof BuggyShowcase> = {
  title: 'Debug/BuggyShowcase',
  component: BuggyShowcase,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof BuggyShowcase>;

export const Default: Story = {};
