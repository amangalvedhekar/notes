import type { Meta, StoryObj } from '@storybook/react-native';
import { fn } from 'storybook/test';
import { ForgotPassword } from '@amangalvedhekar/components';
import { View } from 'react-native';

const onUpdatePassword = fn().mockName('onUpdatePassword');

const meta: Meta<typeof ForgotPassword> = {
  component: ForgotPassword,
  title: 'Templates/ForgotPassword',
  decorators: [
    (Story) => (
      <View style={{ minHeight: 760, paddingHorizontal: 12 }}>
        <Story />
      </View>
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
