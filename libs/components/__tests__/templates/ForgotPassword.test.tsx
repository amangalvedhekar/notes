import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import { forgotPasswordIds } from '@amangalvedhekar/test-ids';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ForgotPassword, ThemeProvider } from '../../src';

const validPassword = 'Password1!';

const renderTemplate = (
  onUpdatePassword: (password: string) => void | Promise<void> = jest.fn(),
) =>
  render(
    <ThemeProvider defaultTheme="light">
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 390, height: 844 },
          insets: { top: 0, right: 0, bottom: 0, left: 0 },
        }}
      >
        <ForgotPassword
          heading="Create a new password"
          subheading="Choose a new password for your account"
          onUpdatePassword={onUpdatePassword}
        />
      </SafeAreaProvider>
    </ThemeProvider>,
  );

const enterPasswords = (password: string, confirmation = password) => {
  fireEvent.changeText(
    screen.getByTestId(forgotPasswordIds.passwordInput),
    password,
  );
  fireEvent.changeText(
    screen.getByTestId(forgotPasswordIds.confirmPasswordInput),
    confirmation,
  );
};

describe('ForgotPassword', () => {
  it('renders the supplied content and form controls', () => {
    renderTemplate();

    expect(screen.getByText('Create a new password')).toBeTruthy();
    expect(
      screen.getByText('Choose a new password for your account'),
    ).toBeTruthy();
    expect(screen.getByText('New Password')).toBeTruthy();
    expect(screen.getByText('Confirm Password')).toBeTruthy();
    expect(screen.getByText('Update Password')).toBeTruthy();
  });

  it('shows live password requirements after typing begins', () => {
    renderTemplate();

    expect(
      screen.queryByText('Must be at least 8 characters long'),
    ).toBeNull();

    fireEvent.changeText(
      screen.getByTestId(forgotPasswordIds.passwordInput),
      'password',
    );

    expect(screen.getByText('Must be at least 8 characters long')).toBeTruthy();
    expect(screen.getByText('Must contain one uppercase letter')).toBeTruthy();
    expect(screen.getByText('Must contain one lowercase letter')).toBeTruthy();
    expect(screen.getByText('Must contain one special character')).toBeTruthy();
    expect(screen.getByText('Must contain one digit')).toBeTruthy();
  });

  it('does not submit a password that fails the requirements', () => {
    const onUpdatePassword = jest.fn();
    renderTemplate(onUpdatePassword);

    enterPasswords('password');
    fireEvent.press(screen.getByTestId(forgotPasswordIds.submitButton));

    expect(onUpdatePassword).not.toHaveBeenCalled();
    expect(screen.getByTestId(forgotPasswordIds.passwordError)).toBeTruthy();
  });

  it('does not submit when the confirmation does not match', () => {
    const onUpdatePassword = jest.fn();
    renderTemplate(onUpdatePassword);

    enterPasswords(validPassword, 'Different1!');
    fireEvent.press(screen.getByTestId(forgotPasswordIds.submitButton));

    expect(onUpdatePassword).not.toHaveBeenCalled();
    expect(
      screen.getByText('Confirm password must match password'),
    ).toBeTruthy();
  });

  it('submits a valid password', async () => {
    const onUpdatePassword = jest.fn().mockResolvedValue(undefined);
    renderTemplate(onUpdatePassword);

    enterPasswords(validPassword);
    fireEvent.press(screen.getByTestId(forgotPasswordIds.submitButton));

    await waitFor(() =>
      expect(onUpdatePassword).toHaveBeenCalledWith(validPassword),
    );
    expect(onUpdatePassword).toHaveBeenCalledTimes(1);
  });

  it('shows an error when updating the password fails', async () => {
    const error = new Error('Request failed');
    const consoleError = jest
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    const onUpdatePassword = jest.fn().mockRejectedValue(error);
    renderTemplate(onUpdatePassword);

    enterPasswords(validPassword);
    fireEvent.press(screen.getByTestId(forgotPasswordIds.submitButton));

    expect(
      await screen.findByText('Unable to update your password. Try again.'),
    ).toBeTruthy();
    expect(consoleError).toHaveBeenCalledWith(error);

    consoleError.mockRestore();
  });
});
