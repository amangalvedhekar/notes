import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { AuthContext, Login } from '@amangalvedhekar/components';

const onForgotPasswordPress = fn().mockName('onForgotPasswordPress');
const onRegistrationPress = fn().mockName('onRegistrationPress');

const StoryLink = ({ href, onPress, children }: {
  href: string;
  onPress: () => void;
  children: string;
}) => (
  <a href={href} onClick={(event) => { event.preventDefault(); onPress(); }}>
    {children}
  </a>
);

const mockAuthContextValue = {
  register: async () => undefined as never,
  logIn: async () => undefined as never,
  confirmUser: async () => undefined as never,
  completeAutoSignIn: async () => undefined as never,
  logout: async () => undefined,
  passwordResetRequest: async () => undefined as never,
  passwordResetConfirmation: async () => undefined,
  isAuthLoading: false,
  isSignedIn: false,
  username: null,
};

const meta: Meta<typeof Login> = {
  component: Login,
  tags: ['autodocs'],
  title: 'Templates/Login',
  decorators: [(Story) => (
    <AuthContext.Provider value={mockAuthContextValue}>
      <div style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', height: 760, padding: 24, width: '100%' }}>
        <Story />
      </div>
    </AuthContext.Provider>
  )],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: 'Login',
    subheading: 'Welcome back',
    forgotPasswordLink: <StoryLink href="/forgot-password" onPress={onForgotPasswordPress}>Forgot password?</StoryLink>,
    registrationLink: <StoryLink href="/register" onPress={onRegistrationPress}>Sign up</StoryLink>,
  },
};
