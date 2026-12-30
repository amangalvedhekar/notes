import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ForgotPassword } from '@amangalvedhekar/components';

const onUpdatePassword = fn().mockName('onUpdatePassword');

const meta: Meta<typeof ForgotPassword> = {
  component: ForgotPassword,
  tags: ['autodocs'],
  title: 'Templates/ForgotPassword',
  decorators: [
    (Story) => (
      <div
        style={{
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          height: 760,
          padding: 24,
          width: '100%',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: 'Create a new password',
    subheading: 'Choose a new password for your account',
    onUpdatePassword,
  },
};
