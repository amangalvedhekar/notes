import {
  render,
  renderAsync,
  screen,
  userEvent,
} from '@testing-library/react-native';
import * as Auth from 'aws-amplify/auth';
import { AuthProvider, Button, ThemeProvider, useAuth } from '../../src';

jest.mock('aws-amplify/auth');

type TriggerProps = {
  triggerType: TriggerType;
  username?: string;
  password?: string;
  confirmationCode?: string;
  newPassword?: string;
};

const Trigger = ({
  triggerType,
  username = '',
  password = '',
  confirmationCode = '',
  newPassword = '',
}: TriggerProps) => {
  const {
    logIn,
    register,
    confirmUser,
    logout,
    passwordResetRequest,
    passwordResetConfirmation,
  } = useAuth();
  const onPress = async () => {
    const lookUp = {
      logIn: () => logIn({ username, password }),
      register: () => register({ username, password }),
      confirmUser: () => confirmUser({ username, confirmationCode }),
      logout,
      passwordResetRequest: () => passwordResetRequest({ username }),
      passwordResetConfirmation: () =>
        passwordResetConfirmation({ username, confirmationCode, newPassword }),
    }[triggerType];
    await lookUp();
  };
  return (
    <Button testID="test-button" onPress={onPress}>
      Press Me
    </Button>
  );
};
export type TriggerType =
  | 'logIn'
  | 'register'
  | 'confirmUser'
  | 'logout'
  | 'passwordResetRequest'
  | 'passwordResetConfirmation';
const ComponentUnderTest = ({
  triggerType = 'register',
}: {
  triggerType?: TriggerType;
}) => {
  return (
    <ThemeProvider defaultTheme="dark">
      <AuthProvider>
        <Trigger triggerType={triggerType} />
      </AuthProvider>
    </ThemeProvider>
  );
};
describe('Auth Context', () => {
  beforeEach(() => {
    (Auth as jest.Mocked<typeof Auth>).getCurrentUser = jest
      .fn()
      .mockResolvedValue({ userId: '', username: '' });
  });

  it('renders without crashing', async () => {
    await renderAsync(<ComponentUnderTest />);
    expect(screen.getByText('Press Me')).toBeTruthy();
  });

  it(`calls signUp from amplify when register is called`, async () => {
    const user = userEvent.setup();
    const mockedSignUp = jest.fn();
    const expectedParams = {
      password: '',
      username: '',
      options: {
        autoSignIn: { authFlowType: 'USER_PASSWORD_AUTH' },
        userAttributes: { email: '' },
      },
    };

    (Auth as jest.Mocked<typeof Auth>).signUp = mockedSignUp.mockResolvedValue({
      isSignUpComplete: false,
      nextStep: {
        signUpStep: 'CONFIRM_SIGN_UP',
        codeDeliveryDetails: {},
      },
    });
    render(<ComponentUnderTest triggerType="register" />);
    const element = screen.getByTestId('test-button');
    await user.press(element);
    expect(mockedSignUp).toHaveBeenCalledTimes(1);
    expect(mockedSignUp).toHaveBeenCalledWith(expectedParams);
  });

  it('calls signIn and loads the current user when logIn is called', async () => {
    const user = userEvent.setup();
    const mockedSignIn = jest.fn().mockResolvedValue({
      isSignedIn: true,
      nextStep: { signInStep: 'DONE' },
    });
    const mockedGetCurrentUser = jest
      .fn()
      .mockResolvedValue({ userId: 'user-id', username: 'person@example.com' });

    (Auth as jest.Mocked<typeof Auth>).signIn = mockedSignIn;
    (Auth as jest.Mocked<typeof Auth>).getCurrentUser = mockedGetCurrentUser;

    render(<ComponentUnderTest triggerType="logIn" />);
    const element = screen.getByTestId('test-button');
    await user.press(element);

    expect(mockedSignIn).toHaveBeenCalledTimes(1);
    expect(mockedSignIn).toHaveBeenCalledWith({ username: '', password: '' });
    expect(mockedGetCurrentUser).toHaveBeenCalledTimes(2);
  });

  it('calls confirmSignUp from amplify when confirmUser is called', async () => {
    const user = userEvent.setup();
    const mockedConfirmSignUp = jest.fn();
    const expectedParams = { confirmationCode: '', username: '' };
    (Auth as jest.Mocked<typeof Auth>).confirmSignUp =
      mockedConfirmSignUp.mockResolvedValue({
        isSignUpComplete: true,
        nextStep: { signUpStep: 'DONE' },
      });
    render(<ComponentUnderTest triggerType="confirmUser" />);
    const element = screen.getByTestId('test-button');
    await user.press(element);
    expect(mockedConfirmSignUp).toHaveBeenCalledTimes(1);
    expect(mockedConfirmSignUp).toHaveBeenCalledWith(expectedParams);
  });

  it('calls signOut from amplify when logout is called', async () => {
    const user = userEvent.setup();
    const mockedSignOut = jest.fn().mockResolvedValue(undefined);
    (Auth as jest.Mocked<typeof Auth>).signOut = mockedSignOut;

    render(<ComponentUnderTest triggerType="logout" />);
    await user.press(screen.getByTestId('test-button'));

    expect(mockedSignOut).toHaveBeenCalledTimes(1);
  });

  it('requests a password reset from amplify', async () => {
    const user = userEvent.setup();
    const mockedResetPassword = jest.fn().mockResolvedValue({
      isPasswordReset: false,
      nextStep: {
        resetPasswordStep: 'CONFIRM_RESET_PASSWORD_WITH_CODE',
        codeDeliveryDetails: {},
      },
    });
    (Auth as jest.Mocked<typeof Auth>).resetPassword = mockedResetPassword;

    render(
      <ThemeProvider defaultTheme="dark">
        <AuthProvider>
          <Trigger
            triggerType="passwordResetRequest"
            username="person@example.com"
          />
        </AuthProvider>
      </ThemeProvider>
    );
    await user.press(screen.getByTestId('test-button'));

    expect(mockedResetPassword).toHaveBeenCalledWith({
      username: 'person@example.com',
    });
  });

  it('confirms a password reset with amplify', async () => {
    const user = userEvent.setup();
    const mockedConfirmResetPassword = jest.fn().mockResolvedValue(undefined);
    (Auth as jest.Mocked<typeof Auth>).confirmResetPassword =
      mockedConfirmResetPassword;

    render(
      <ThemeProvider defaultTheme="dark">
        <AuthProvider>
          <Trigger
            confirmationCode="123456"
            newPassword="new-password"
            triggerType="passwordResetConfirmation"
            username="person@example.com"
          />
        </AuthProvider>
      </ThemeProvider>
    );
    await user.press(screen.getByTestId('test-button'));

    expect(mockedConfirmResetPassword).toHaveBeenCalledWith({
      confirmationCode: '123456',
      newPassword: 'new-password',
      username: 'person@example.com',
    });
  });
});
